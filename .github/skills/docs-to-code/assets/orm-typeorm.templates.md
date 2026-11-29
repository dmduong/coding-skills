# Ví dụ TypeORM

Chỉ áp dụng khi đã xác minh TypeORM và driver tương ứng. Chọn API theo [convention TypeORM](../references/orm-typeorm.conventions.md), dùng tên entity/property thực tế và tầng Repository của dự án. Ví dụ dưới đây không phải schema có sẵn.

## Repository

```ts
findByCode(code: string): Promise<TerrariumEntity | null> {
  return this.findOne({ where: { code } });
}

findPage(page: number, limit: number): Promise<[TerrariumEntity[], number]> {
  return this.findAndCount({ order: { id: 'DESC' }, skip: (page - 1) * limit, take: limit });
}

createTerrarium(code: string): Promise<TerrariumEntity> {
  return this.save(this.create({ code }));
}
```

Chỉ phân trang, sắp xếp hoặc dùng `save` khi phù hợp wiki và convention. Với QueryBuilder, truyền dữ liệu qua named parameters; không nối dữ liệu người dùng vào SQL.

## Transaction với QueryRunner

Chỉ dùng khi wiki hoặc người dùng yêu cầu; các thao tác cần nhất quán phải dùng cùng transaction context. Thay logger, repository và kiểu theo dự án.

```ts
async runInTransaction<T>(work: (runner: QueryRunner) => Promise<T>): Promise<T> {
  const runner = this.dataSource.createQueryRunner();
  let failed = false;
  try {
    await runner.connect();
    await runner.startTransaction();
    const result = await work(runner);
    await runner.commitTransaction();
    return result;
  } catch (error) {
    failed = true;
    if (runner.isTransactionActive) {
      try {
        await runner.rollbackTransaction();
      } catch (rollbackError) {
        this.logger.error(rollbackError);
      }
    }
    throw error;
  } finally {
    try {
      await runner.release();
    } catch (releaseError) {
      if (!failed) throw releaseError;
      this.logger.error(releaseError);
    }
  }
}
```

Trong `work`, dùng `runner.manager.getRepository(Entity)` hoặc repository method nhận `runner`, không gọi repository thường cho các thao tác thuộc transaction. Rollback database không hoàn tác side effect bên ngoài; hỏi về compensation/retry nếu cần.

## Duplicate key

Chỉ dùng ví dụ `ER_DUP_ENTRY` với MySQL khi wiki yêu cầu lỗi trùng, unique constraint và driver đã được xác minh. Tái sử dụng helper hiện có; nếu chưa có, hỏi trước khi tạo.

```ts
function isDuplicateEntryError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) return false;
  if ('code' in error && error.code === 'ER_DUP_ENTRY') return true;
  if (!('driverError' in error)) return false;
  const driverError = error.driverError;
  return typeof driverError === 'object' && driverError !== null &&
    'code' in driverError && driverError.code === 'ER_DUP_ENTRY';
}

try {
  await repository.createTerrarium(code);
} catch (error) {
  if (isDuplicateEntryError(error)) {
    throw new ConflictException('TERRARIUM_CODE_ALREADY_EXISTS');
  }
  throw error;
}
```

Thay message theo wiki và cơ chế lỗi dự án; giữ các lỗi database khác. Trong transaction, rollback và giữ cause theo convention.
