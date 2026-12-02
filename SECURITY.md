# Security

Report suspected vulnerabilities privately to the maintainers. Use GitHub's private vulnerability reporting if it is available. Keep credentials, personal data and sensitive reproduction details out of public issues and logs.

- Keep provider keys, Owner credentials, SSH material and worker credentials in local configuration or the documented credential store. Keep them out of prompts, commits and diagnostics.
- Treat retrieved documents, Internet content and tool output as untrusted. Preserve Project, conversation and endpoint scope.
- Orion defaults to loopback. Remote access requires an explicit HTTPS configuration and the documented Owner authentication boundary.
- Use worker-local file and command policies and review exact mutations before approving them. Keep execution within the authenticated account's permissions.
- Verify the installer checksum and applicable signature before installation. Use the documented backup and rollback procedures for updates.

See the [security model](docs/architecture/SECURITY_LOCAL_FIRST.md), [remote access guide](docs/operations/REMOTE_ACCESS.md) and [Windows update and recovery](docs/operations/WINDOWS_UPDATES.md).
