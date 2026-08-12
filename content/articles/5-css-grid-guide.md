---
title: "CSS Grid 布局完全指南"
category: "tech"
tags: ["css", "javascript"]
author: "小明"
date: "2024-05-12"
coverImage: ""
excerpt: "CSS Grid 是一个二维布局系统，可以同时处理行和列，让页面布局变得更加灵活..."
---

# CSS Grid 布局完全指南

## 什么是 CSS Grid？

CSS Grid 是一个二维布局系统，可以同时处理行和列。

## 基础概念

### 容器和项目
- **容器**：设置 display: grid 的元素
- **项目**：容器的直接子元素

### 行和列
使用 grid-template-columns 和 grid-template-rows 定义。

```css
.container {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  grid-template-rows: auto 1fr auto;
  gap: 20px;
}
```

## 常用属性

### 对齐方式
- justify-content：水平对齐
- align-content：垂直对齐
- place-content：简写

### 项目对齐
- justify-self
- align-self
- place-self

## 实战案例

### 圣杯布局
```css
.layout {
  display: grid;
  grid-template-areas:
    "header header header"
    "nav main aside"
    "footer footer footer";
  grid-template-rows: auto 1fr auto;
  grid-template-columns: 200px 1fr 200px;
  min-height: 100vh;
}
```

### 响应式网格
```css
.grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
}
```

## Grid vs Flexbox

### Grid
- 二维布局
- 适合整体页面布局

### Flexbox
- 一维布局
- 适合组件内部布局

## 浏览器支持

现代浏览器都支持 CSS Grid，可以放心使用。

## 总结

CSS Grid 是现代 CSS 布局的强大工具，掌握它可以轻松实现各种复杂布局。

---

你在项目中使用 CSS Grid 吗？欢迎分享你的经验！
