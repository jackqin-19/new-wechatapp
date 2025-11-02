# 微信小程序项目

## 项目介绍
本项目是一个微信小程序应用，提供多种功能模块，包括设备管理、活动、会议、服务等功能。

## 功能模块

### 主要功能
- **设备管理**：提供设备相关的功能和服务
- **活动管理**：活动列表展示和详情查看
- **会议管理**：会议室预订、会议详情查看
- **服务系统**：提供各类服务信息查询和使用
- **个人中心**：用户个人信息管理

### 具体页面
- **活动页面**：`pages/device/activity/`
- **活动详情**：`pages/device/activitydetail/`
- **活动申请**：`pages/device/apply/`
- **会议室列表**：`pages/device/conference/`
- **会议详情**：`pages/device/conferencedetail/`
- **个人中心**：`pages/device/my/`
- **我的会议列表**：`pages/device/myconferencelist/`
- **物业信息**：`pages/device/property/`
- **问题反馈**：`pages/device/question/`
- **资源管理**：`pages/device/resource/`
- **服务列表**：`pages/device/service/`
- **服务详情**：`pages/device/servicedetail/`
- **空间管理**：`pages/device/space/`
- **空间预订**：`pages/device/spacereserve/`
- **待办事项**：`pages/device/todo/`

## 项目结构

```
├── app.js           # 小程序入口文件
├── app.json         # 全局配置
├── app.wxss         # 全局样式
├── images/          # 图片资源目录
├── pages/           # 页面文件夹
│   ├── device/      # 设备相关页面
│   └── main/        # 主页面
├── utils/           # 工具类
└── project.config.json  # 项目配置文件
```

## 技术栈
- 微信小程序原生开发
- JavaScript
- WXML (微信小程序标记语言)
- WXSS (微信小程序样式语言)

## 开发环境
- 微信开发者工具
- Node.js

## 如何开始

1. 克隆本项目到本地
2. 使用微信开发者工具打开项目
3. 配置小程序AppID
4. 编译并运行项目

## 注意事项
- 请确保已在微信开发者工具中配置正确的AppID
- 如需调用云开发功能，请在project.config.json中配置云开发环境
- 图片资源已放置在images目录下，请根据需要使用

## License
MIT