---
sidebar_position: 2
title: Visual SLAM (Isaac ROS)
---

# Mapping the World: Visual SLAM

Robots need to know where they are. Traditionally, we use **LiDAR SLAM** (Simultaneous Localization and Mapping), which is accurate but expensive.

**Visual SLAM (VSLAM)** uses cameras to track features in the environment (corners, edges) to estimate pose.

## Why Isaac ROS VSLAM?

Running VSLAM on a CPU is slow. `isaac_ros_visual_slam` utilizes the **Elbrus** library on the GPU, allowing it to process stereo processing at high frame rates (30fps+) on embedded Jetson devices.

## The Pipeline

1.  **Input**: Stereo Camera images (Left + Right).
2.  **Feature Tracking**: GPU identifies distinctive points.
3.  **Optimization**: Graph optimization to minimize error.
4.  **Output**: `TF` transforms (Map -> Odom -> Base_Link).

## Implementation

To run VSLAM, you need to launch the composable node container.

```python
# Launch snippet for isaac_ros_visual_slam
from launch_ros.actions import ComposableNodeContainer
from launch_ros.descriptions import ComposableNode

vslam_node = ComposableNode(
    package='isaac_ros_visual_slam',
    plugin='isaac_ros::visual_slam::VisualSlamNode',
    name='visual_slam',
    parameters=[{
        'enable_image_denoising': True,
        'rectified_images': True,
        'enable_imu_fusion': True
    }],
    remappings=[
        ('stereo_camera/left/image_rect', '/camera/left/image_rect'),
        ('stereo_camera/right/image_rect', '/camera/right/image_rect'),
        ('stereo_camera/left/camera_info', '/camera/left/camera_info'),
        ('stereo_camera/right/camera_info', '/camera/right/camera_info')
    ]
)
```

:::tip
**IMU Fusion**: VSLAM can be jittery. Fusing it with a high-frequency IMU (Inertial Measurement Unit) makes the localization robust to sudden jerks or motion blur.
:::
