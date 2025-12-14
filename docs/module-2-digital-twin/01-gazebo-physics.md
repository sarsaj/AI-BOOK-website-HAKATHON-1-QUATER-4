---
sidebar_position: 2
title: Gazebo Physics
---

# Physics in Gazebo

Gazebo is the de-facto standard simulator for ROS 2. It handles rigid body dynamics, allowing us to test if our URDF description actually holds up against gravity.

## Spawning Your Robot

To bring our URDF from Module 1 into a Gazebo world, we use the `gazebo_ros` package.

```bash
ros2 launch gazebo_ros pose_publisher.launch.py
ros2 run gazebo_ros spawn_entity.py -topic robot_description -entity my_humanoid
```

## Physics Engines

Gazebo supports multiple physics engines.
- **ODE (Open Dynamics Engine)**: The default. Good for general purpose stability.
- **Bullet**: Often better for constraints and friction.
- **Dart**: Great for articulated bodies (like humanoids).

## Critical Properties

If your robot "explodes" (parts fly everywhere) or jitters upon spawning, check these tags in your URDF:

### 1. Collision Geometry
Visual geometry can be complex (millions of polygons), but collision geometry must be simple (Box, Cylinder, Sphere).
```xml
<collision>
  <geometry>
    <cylinder length="0.5" radius="0.05"/>
  </geometry>
</collision>
```

### 2. Inertial Matrix
Gazebo needs to know the mass and moment of inertia.
```xml
<inertial>
  <mass value="5.0"/>
  <inertia ixx="0.01" ixy="0.0" ixz="0.0" iyy="0.01" iyz="0.0" izz="0.01"/>
</inertial>
```
:::danger
If `ixx`, `iyy`, or `izz` are 0 or negative, physics math breaks, and the simulation will crash or the robot will fly into space.
:::

### 3. Friction
Defined in the `<gazebo>` tag extension.
```xml
<gazebo reference="foot_link">
  <mu1>0.9</mu1> <!-- Static friction -->
  <mu2>0.9</mu2> <!-- Dynamic friction -->
</gazebo>
```
Without high friction on the feet, your humanoid will slip as if it is on ice.
