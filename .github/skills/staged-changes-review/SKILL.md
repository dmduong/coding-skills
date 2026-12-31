---
name: staged-changes-review
description: Review the source code in Git staged changes (already `git add`, not yet committed) against the project standards and report violations in a table; read-only, never edits code. Use when the user runs "/staged-changes-review" or asks to "review staged changes", "review staged code", "check what I've git added", "review before commit", "xem xét mã nguồn đang stage", "review code đã stage".
---

# Staged changes review

Review the source code currently in `staged changes`.

## Steps

1. Read the `Rules` section.

2. Run the [`git diff --staged`](./scripts/get_staged_diff.sh) script on the current branch. If there are no changes, stop immediately and tell the user.

3. Read the `Standards` section and review the changed source code obtained in step 2.

4. Report the issues found in step 3. Use the report template below to present them to the user.

## Rules

- `staged changes` must contain source code.

- Review only the content that is changed and inside `staged changes`.

- This skill has `read` permission only.

## Standards

1. Naming
   - Files and directories: `kebab-case`, with a role suffix (`.module.ts`, `.controller.ts`, `.service.ts`, `.repository.ts`, `.entity.ts`, `.dto.ts`, `.ro.ts`, `.spec.ts`).
   - Classes, interfaces, enums: `PascalCase`; classes carry a role suffix (`Service`, `Dto`, `Ro`...).
   - Functions, variables, properties, JSON fields: `camelCase`; booleans express a state/condition.
   - Constants, enum members: `UPPER_SNAKE_CASE`.
   - Database columns: `snake_case`, mapped through TypeORM Entity/Column.

2. Coding style
   - Follows Prettier (single quotes, trailing commas, max line length 120) and ESLint (`===` comparisons, no unused imports).
   - Use `async`/`await`; avoid `any` when a specific type exists.
   - Cross-module imports use the `@sign/*` alias; imports inside a module use relative paths.
   - Respect the layering: Controller only receives/validates the request and calls the Service; Service handles business logic; Repository accesses data.
   - Input through DTOs (`class-validator`), output through ROs (`class-transformer`); Swagger decorators are present.
   - Comments in English, only when the logic is not obvious.

3. Security
   - No secrets, tokens or passwords in source code; do not log or return sensitive data.
   - Do not bypass the authentication guard; endpoints that need authorization must have `@Permissions(...)`.
   - Input must be validated; queries use TypeORM/QueryBuilder parameters, no SQL string concatenation.
   - Errors are thrown as `HttpException` with the centralized `ErrorCode`; do not swallow errors, do not expose stack traces to the client.

4. Other
   - Transactions follow the standard structure: keep `HttpException` as is, roll back on error, `release()` in `finally`.
   - Behavior changes must add or update the `.spec.ts` unit test next to the source.
   - No new libraries; do not duplicate helpers/constants that already exist in `src/common`.
   - No leftover debug code (`console.log`), commented-out code or out-of-scope changes.

## Report template

```md
| No.   | Severity   | Standard        | File            | Content             | Note   |
| ----- | ---------- | --------------- | --------------- | ------------------- | ------ |
| <no.> | <severity> | <standard_name> | <modified_file> | <violation_content> | <note> |
```

- The `Severity` column uses the following values:
  - `High`: wrong behavior, security vulnerability, data exposure.
  - `Medium`: convention deviation that may cause bugs later or loses operational information.
  - `Low`: affects readability only.
