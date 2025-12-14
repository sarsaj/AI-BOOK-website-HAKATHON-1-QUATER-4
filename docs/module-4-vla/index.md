---
sidebar_position: 1
title: Introduction to VLA
---

# Vision-Language-Action (VLA)

Classical robotics is rigid. If you hard-code a robot to "Pick up the Red Cup", and you swap it for a Blue Cup, the robot fails.

**Vision-Language-Action (VLA)** models change this by giving the robot semantic understanding. It understands that a cup is a cup, regardless of color, because it has "read" the internet.

## The Paradigm Shift

| Feature | Classical Robotics | VLA Robotics |
| :--- | :--- | :--- |
| **Instruction** | Fixed Code (`move_to(x,y)`) | Natural Language ("Clean up") |
| **Perception** | Geometric (LiDAR points) | Semantic (CLIP embeddings) |
| **Logic** | State Machines (If/Else) | Probabilistic Reasoning (LLMs) |

## The VLA Loop

1.  **See (Vision)**: A Vision Transformer (ViT) converts images into vectors.
2.  **Think (Language)**: An LLM (like GPT-4 or Llama 3) processes the vectors + user text instructions.
3.  **Do (Action)**: The LLM outputs a sequence of robotic primitives (`pick`, `place`, `home`).

## The Challenge: Latency

LLMs are slow (seconds). Robots must be fast (milliseconds).
**Solution**: Use the LLM as the "Captain" (High-level decisions) and ROS 2 nodes as the "Soldiers" (Low-level reflex control).
