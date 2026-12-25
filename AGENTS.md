# Instad

## Product
Read `README.md` for project scope. For changes to Instad, start at `lib/main.dart` and trace the affected behavior to its callers. Keep changes within this project's scope.

## Design
Preserve Flutter navigation, platform conventions and existing artwork. Exercise the changed flow on a device or simulator.

## Security
Use synthetic inputs for tests. Keep credentials, private data and local settings out of code, logs and commits.

## Check your work
Use Node 22. Run `node --test repository-smoke.test.mjs` to check Flutter startup and local imports. This is a smoke check. Confirm the current prerequisites before running `flutter analyze`, `flutter test`. Run the affected project tests and exercise the changed behavior separately. Report failures and untested paths.

## Review and delivery
A second agent reviews the change before merge. When a pull request is authorized, fix failed checks and address review comments until resolved. The owner decides whether to merge.

## Ask first
Get explicit approval before publishing, merging, changing access, deleting data, spending money or modifying production. Keep existing project restrictions in force.
