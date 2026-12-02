# Model backends

Orion supports DeepSeek, Claude Messages and OpenAI Responses through provider-neutral adapters. A separate Chat Completions-compatible profile is available. See [provider profiles](PROVIDER_PROFILES.md).

## Core contract

The runtime sends normalized system/conversation/tool definitions and receives
normalized stream events/turns. Vendor wire messages, stream deltas, opaque
continuation state and SDK objects remain behind adapters. A provider may require
state to survive a tool loop; keep it adapter-owned and separate from public
conversation/reasoning/log data.

Model profiles declare vendor, protocol, endpoint, model ID, credential reference,
capabilities, option schema and transport/context bounds. No vendor/model-name
heuristic substitutes for declared capabilities. Unsupported features return
explicit errors; no silent provider switch or fake tool support.

DeepSeek has its own tested profile/options; Claude uses native Messages;
OpenAI uses native Responses with a separate Chat Completions-compatible path.
The shared conformance suite covers tool roundtrip, stream reconstruction,
cancellation, errors/usage/state and no tool-mutation replay.

## Verification

Provider profiles and protocol fixtures cover the supported paths. See [implementation status](../development/IMPLEMENTATION_STATUS.md) for live acceptance limits.
