---
sidebar_position: 2
title: System Architecture
---

# System Architecture

To make a complex robot reliable, we cannot just write one giant Python script. We need a robust architecture. Use the **Orchestrator Pattern**.

## The Architecture Diagram

```mermaid
graph TD
    User((User)) -->|Voice Command| A[Whisper Node]
    A -->|Text| B[Orchestrator Node]
    
    subgraph "Cognition Layer"
    B <-->|API Call| C{LLM Planner}
    end
    
    subgraph "Action Layer"
    B -->|Goal Pose| D[Nav2 Stack]
    B -->|Joint Trajectory| E[MoveIt Stack]
    end
    
    subgraph "Perception Layer"
    F[Camera] -->|Images| G[VSLAM]
    F -->|Point Cloud| H[Object Detection]
    H -->|Object Pose| B
    IsObstructed{Obstacle?} -->|Costmap Update| D
    end
```

## The Orchestrator

The Orchestrator is a State Machine. It tracks the overall *mission status*.

### States
1.  **IDLE**: Waiting for voice command.
2.  **PLANNING**: Sending text to LLM and parsing JSON.
3.  **NAVIGATING**: Moving to a location.
4.  **MANIPULATING**: Picking or Placing or object.
5.  **ERROR**: Something went wrong (path blocked, dropped object).

### State Transitions
- **IDLE** -> (Voice Detected) -> **PLANNING**
- **PLANNING** -> (Valid Plan) -> **NAVIGATING**
- **NAVIGATING** -> (Goal Reached) -> **MANIPULATING**
- **MANIPULATING** -> (Success) -> **IDLE**
