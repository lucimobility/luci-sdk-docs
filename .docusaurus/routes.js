import React from 'react';
import ComponentCreator from '@docusaurus/ComponentCreator';

export default [
  {
    path: '/ros2/docs/markdown-page',
    component: ComponentCreator('/ros2/docs/markdown-page', '36b'),
    exact: true
  },
  {
    path: '/ros2/docs/next',
    component: ComponentCreator('/ros2/docs/next', 'ca7'),
    routes: [
      {
        path: '/ros2/docs/next/',
        component: ComponentCreator('/ros2/docs/next/', '036'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/code-of-conduct',
        component: ComponentCreator('/ros2/docs/next/code-of-conduct', 'd6d'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/contributing',
        component: ComponentCreator('/ros2/docs/next/contributing', '82b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Examples/examples',
        component: ComponentCreator('/ros2/docs/next/Examples/examples', '0ac'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Examples/slam',
        component: ComponentCreator('/ros2/docs/next/Examples/slam', 'e5c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Installation/manual-installation',
        component: ComponentCreator('/ros2/docs/next/Installation/manual-installation', 'b6d'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Installation/moving-from-jfrog',
        component: ComponentCreator('/ros2/docs/next/Installation/moving-from-jfrog', '04b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Installation/Quick-Start/',
        component: ComponentCreator('/ros2/docs/next/Installation/Quick-Start/', '990'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/next/Packages/Basic Teleop/teleop', 'f5c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/next/Packages/GRPC Interface/grpc_package', '47f'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/next/Packages/Messages/msgs_package', 'cd4'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/next/Packages/Third Party/third_party_package', 'd7c'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/next/Packages/Transforms/luci_transforms_package', '839'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/next/troubleshooting',
        component: ComponentCreator('/ros2/docs/next/troubleshooting', '657'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/v3.0.0',
    component: ComponentCreator('/ros2/docs/v3.0.0', '50d'),
    routes: [
      {
        path: '/ros2/docs/v3.0.0/',
        component: ComponentCreator('/ros2/docs/v3.0.0/', '158'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/code-of-conduct',
        component: ComponentCreator('/ros2/docs/v3.0.0/code-of-conduct', '625'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/CONTRIBUTING',
        component: ComponentCreator('/ros2/docs/v3.0.0/CONTRIBUTING', '61e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Examples/examples',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Examples/examples', 'e93'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Examples/slam',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Examples/slam', '064'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Getting-Started/',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Getting-Started/', '684'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Getting-Started/docker',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Getting-Started/docker', 'e51'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/dependencies',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/dependencies', '599'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/install-grpc',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/install-grpc', '604'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/luci-ros2-sdk-install',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/luci-ros2-sdk-install', '780'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/ros-install',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/How-To/Installation/ros-install', '042'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/Packages/Basic Teleop/teleop', 'f27'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/Packages/GRPC Interface/grpc_package', '9be'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/Packages/Messages/msgs_package', '09b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/Packages/Third Party/third_party_package', '8db'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/ROS2 SDK/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/v3.0.0/ROS2 SDK/Packages/Transforms/luci_transforms_package', 'd02'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/troubleshooting',
        component: ComponentCreator('/ros2/docs/v3.0.0/troubleshooting', 'd37'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/Using Encoders/encoders',
        component: ComponentCreator('/ros2/docs/v3.0.0/Using Encoders/encoders', '5cd'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/Using Encoders/firmware',
        component: ComponentCreator('/ros2/docs/v3.0.0/Using Encoders/firmware', 'f06'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.0/Using Encoders/shield',
        component: ComponentCreator('/ros2/docs/v3.0.0/Using Encoders/shield', '711'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/v3.0.1',
    component: ComponentCreator('/ros2/docs/v3.0.1', 'cf9'),
    routes: [
      {
        path: '/ros2/docs/v3.0.1/',
        component: ComponentCreator('/ros2/docs/v3.0.1/', 'dce'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/code-of-conduct',
        component: ComponentCreator('/ros2/docs/v3.0.1/code-of-conduct', '356'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/CONTRIBUTING',
        component: ComponentCreator('/ros2/docs/v3.0.1/CONTRIBUTING', '7fb'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Examples/examples',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Examples/examples', 'e0b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Examples/slam',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Examples/slam', 'd93'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Getting-Started/',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Getting-Started/', '0bd'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Getting-Started/docker',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Getting-Started/docker', 'df9'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/dependencies',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/dependencies', '897'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/install-grpc',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/install-grpc', '158'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/luci-ros2-sdk-install',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/luci-ros2-sdk-install', '132'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/ros-install',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/How-To/Installation/ros-install', '214'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/Packages/Basic Teleop/teleop', 'ee7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/Packages/GRPC Interface/grpc_package', '7cf'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/Packages/Messages/msgs_package', 'bc0'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/Packages/Third Party/third_party_package', '5d6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/ROS2 SDK/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/v3.0.1/ROS2 SDK/Packages/Transforms/luci_transforms_package', '4f6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/troubleshooting',
        component: ComponentCreator('/ros2/docs/v3.0.1/troubleshooting', '851'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/Using Encoders/encoders',
        component: ComponentCreator('/ros2/docs/v3.0.1/Using Encoders/encoders', 'c5e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/Using Encoders/firmware',
        component: ComponentCreator('/ros2/docs/v3.0.1/Using Encoders/firmware', 'f81'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.1/Using Encoders/shield',
        component: ComponentCreator('/ros2/docs/v3.0.1/Using Encoders/shield', '924'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/v3.0.2',
    component: ComponentCreator('/ros2/docs/v3.0.2', 'b12'),
    routes: [
      {
        path: '/ros2/docs/v3.0.2/',
        component: ComponentCreator('/ros2/docs/v3.0.2/', 'b43'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/code-of-conduct',
        component: ComponentCreator('/ros2/docs/v3.0.2/code-of-conduct', '9e9'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/contributing',
        component: ComponentCreator('/ros2/docs/v3.0.2/contributing', 'd78'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Examples/examples',
        component: ComponentCreator('/ros2/docs/v3.0.2/Examples/examples', '09e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Examples/slam',
        component: ComponentCreator('/ros2/docs/v3.0.2/Examples/slam', 'cca'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Installation/manual-installation',
        component: ComponentCreator('/ros2/docs/v3.0.2/Installation/manual-installation', '3e5'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Installation/Quick-Start/',
        component: ComponentCreator('/ros2/docs/v3.0.2/Installation/Quick-Start/', '615'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/v3.0.2/Packages/Basic Teleop/teleop', '61e'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/v3.0.2/Packages/GRPC Interface/grpc_package', '90a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/v3.0.2/Packages/Messages/msgs_package', '994'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/v3.0.2/Packages/Third Party/third_party_package', '3ba'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/v3.0.2/Packages/Transforms/luci_transforms_package', 'faa'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.2/troubleshooting',
        component: ComponentCreator('/ros2/docs/v3.0.2/troubleshooting', '85a'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/v3.0.3',
    component: ComponentCreator('/ros2/docs/v3.0.3', '59e'),
    routes: [
      {
        path: '/ros2/docs/v3.0.3/',
        component: ComponentCreator('/ros2/docs/v3.0.3/', '0e7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/code-of-conduct',
        component: ComponentCreator('/ros2/docs/v3.0.3/code-of-conduct', 'a62'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/contributing',
        component: ComponentCreator('/ros2/docs/v3.0.3/contributing', '70a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Examples/examples',
        component: ComponentCreator('/ros2/docs/v3.0.3/Examples/examples', '8b8'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Examples/slam',
        component: ComponentCreator('/ros2/docs/v3.0.3/Examples/slam', '016'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Installation/manual-installation',
        component: ComponentCreator('/ros2/docs/v3.0.3/Installation/manual-installation', '112'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Installation/Quick-Start/',
        component: ComponentCreator('/ros2/docs/v3.0.3/Installation/Quick-Start/', '278'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/v3.0.3/Packages/Basic Teleop/teleop', 'de1'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/v3.0.3/Packages/GRPC Interface/grpc_package', '2e8'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/v3.0.3/Packages/Messages/msgs_package', '2dc'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/v3.0.3/Packages/Third Party/third_party_package', '6d6'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/v3.0.3/Packages/Transforms/luci_transforms_package', 'b2b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.3/troubleshooting',
        component: ComponentCreator('/ros2/docs/v3.0.3/troubleshooting', '5a1'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/v3.0.4',
    component: ComponentCreator('/ros2/docs/v3.0.4', '220'),
    routes: [
      {
        path: '/ros2/docs/v3.0.4/',
        component: ComponentCreator('/ros2/docs/v3.0.4/', '7e8'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/code-of-conduct',
        component: ComponentCreator('/ros2/docs/v3.0.4/code-of-conduct', '44b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/contributing',
        component: ComponentCreator('/ros2/docs/v3.0.4/contributing', '5a8'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Examples/examples',
        component: ComponentCreator('/ros2/docs/v3.0.4/Examples/examples', '827'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Examples/slam',
        component: ComponentCreator('/ros2/docs/v3.0.4/Examples/slam', 'e12'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Installation/manual-installation',
        component: ComponentCreator('/ros2/docs/v3.0.4/Installation/manual-installation', '44a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Installation/Quick-Start/',
        component: ComponentCreator('/ros2/docs/v3.0.4/Installation/Quick-Start/', 'd6a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/v3.0.4/Packages/Basic Teleop/teleop', '372'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/v3.0.4/Packages/GRPC Interface/grpc_package', 'de9'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/v3.0.4/Packages/Messages/msgs_package', '1c7'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/v3.0.4/Packages/Third Party/third_party_package', '024'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/v3.0.4/Packages/Transforms/luci_transforms_package', 'd72'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/v3.0.4/troubleshooting',
        component: ComponentCreator('/ros2/docs/v3.0.4/troubleshooting', '463'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '/ros2/docs/',
    component: ComponentCreator('/ros2/docs/', '2a1'),
    routes: [
      {
        path: '/ros2/docs/',
        component: ComponentCreator('/ros2/docs/', '1a4'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/code-of-conduct',
        component: ComponentCreator('/ros2/docs/code-of-conduct', 'fcc'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/contributing',
        component: ComponentCreator('/ros2/docs/contributing', '8af'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Examples/examples',
        component: ComponentCreator('/ros2/docs/Examples/examples', '7dc'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Examples/slam',
        component: ComponentCreator('/ros2/docs/Examples/slam', 'c76'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Installation/manual-installation',
        component: ComponentCreator('/ros2/docs/Installation/manual-installation', '61a'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Installation/moving-from-jfrog',
        component: ComponentCreator('/ros2/docs/Installation/moving-from-jfrog', 'e8f'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Installation/Quick-Start/',
        component: ComponentCreator('/ros2/docs/Installation/Quick-Start/', 'c22'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Packages/Basic Teleop/teleop',
        component: ComponentCreator('/ros2/docs/Packages/Basic Teleop/teleop', 'c11'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Packages/GRPC Interface/grpc_package',
        component: ComponentCreator('/ros2/docs/Packages/GRPC Interface/grpc_package', 'b54'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Packages/Messages/msgs_package',
        component: ComponentCreator('/ros2/docs/Packages/Messages/msgs_package', '19b'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Packages/Third Party/third_party_package',
        component: ComponentCreator('/ros2/docs/Packages/Third Party/third_party_package', '892'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/Packages/Transforms/luci_transforms_package',
        component: ComponentCreator('/ros2/docs/Packages/Transforms/luci_transforms_package', '899'),
        exact: true,
        sidebar: "tutorialSidebar"
      },
      {
        path: '/ros2/docs/troubleshooting',
        component: ComponentCreator('/ros2/docs/troubleshooting', '9f3'),
        exact: true,
        sidebar: "tutorialSidebar"
      }
    ]
  },
  {
    path: '*',
    component: ComponentCreator('*'),
  },
];
