"""
Primitive Types

Purpose
-------
Defines the fundamental primitive types shared throughout the Cosmos
Observability SDK.

Responsibilities
----------------
- Provide a common vocabulary for reusable primitive types.
- Eliminate duplicate type definitions across SDK modules.
- Improve readability and maintainability through consistent typing.

Does NOT
--------
- Define event models.
- Define configuration models.
- Define pipeline components.
- Define adapters or sinks.
"""

from __future__ import annotations

from typing import Any

# =============================================================================
# Structured Data
# =============================================================================

"""
Arbitrary structured metadata associated with an observability event.

Metadata describes the event itself and is intended for structured
logging, analytics, filtering, and diagnostics.
"""
type Metadata = dict[str, Any]


"""
Execution context associated with an observability event.

Context captures information about the execution environment or current
operation that produced the event.
"""
type Context = dict[str, Any]


"""
Immutable collection of event tags.

Tags provide lightweight categorization and are intended for filtering,
searching, and grouping events.
"""
type Tags = frozenset[str]