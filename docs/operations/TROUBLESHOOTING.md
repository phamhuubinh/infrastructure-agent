# Troubleshooting

## Orion does not start

Confirm the package is installed and start the local API directly:

```bash
./install.sh
orion web
```

## Model unavailable

Check the active model profile's provider, protocol, endpoint, model ID,
credentials and reachability from the Orion process. A model failure becomes an
explicit request failure. See [provider profiles](../architecture/PROVIDER_PROFILES.md).

## Model never calls a registered tool

Check that the selected model profile supports tool calls and continuation after
tool results. Check whether the model called `tools.enable` for the
expected capability and inspect the returned schema or ToolResult error.
The canonical registry remains the source of validation and execution authority.
Do not add keyword routing or a user tool picker as a workaround.

## Inspecting a request

Read `GET /api/requests/{request_id}/events` to reconstruct model and tool activity,
or `GET /api/sessions/{session_id}/timeline` for the persisted public conversation.

## Endpoint unavailable or uncertain

Check worker online state, local policy, managed Chromium provisioning and an
interactive Windows/X11 desktop. Wayland fails closed. A revoked credential cannot
reconnect; explicitly re-pair. After `outcome_unknown`, inspect state before issuing
a new mutation. See [ENDPOINTS.md](ENDPOINTS.md).
