# Commit Guidelines

Write every commit message entirely in English and follow the Conventional Commits format:

```text
<type>(<scope>): <description>
```

The scope is optional. Use a short, lowercase description that starts with an imperative verb. Do not end it with a period.

## Types

- `feat`: add a feature
- `fix`: fix a bug
- `docs`: add or update documentation
- `style`: make formatting-only changes
- `refactor`: change code without changing behavior
- `perf`: improve performance
- `test`: add or update tests
- `build`: change build configuration or dependencies
- `ci`: change CI configuration
- `chore`: perform maintenance that does not fit another type

## Examples

```text
feat(navbar): add a home link
fix(contact): correct the email address
docs: document commit guidelines
```

## Breaking changes

Add `!` after the type or scope for a breaking change, and explain it in the commit body or with a `BREAKING CHANGE:` footer.

```text
feat(api)!: remove the legacy endpoint
```
