# HTML Starter Kit

A Gulp-based workflow for building and managing HTML, CSS, and JavaScript projects.


## Table of Contents


- [Introduction](#introduction)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Getting Started](#getting-started)
- [Folder Structure](#folder-structure)

## Introduction

This project provides a Gulp setup for automating common tasks in web development. It includes tasks for processing Sass, minifying CSS and JavaScript, compiling Nunjucks templates, and more. The workflow is designed for both development and production environments.

## Features

- Concatenate and minify CSS and JS files
- Compile Sass into CSS
- Compile Nunjucks templates
- Live-reloading with BrowserSync during development
- HTML validation with htmlhint

## Prerequisites

Before you begin, ensure you have the following installed on your machine:

- [Node.js](https://nodejs.org/)
- [Gulp](https://gulpjs.com/) (install globally via `npm install -g gulp`)

## Getting Started

1. Clone the repository:

    ```bash
    git clone https://github.com/spinxdigital/html-starter-kit/tree/upgrade-master
    ```
2. Install project dependencies:

    npm install

## Development & Production Mode

 Run the following command to start the development server:

    npm start

 Run the following command to start the for production server:

    npm run build

## Folder Structure

```bash
├── app
│   ├── data
│   │   ├── *.json
│   ├── pages
│   ├── ├── *.html
│   ├── templates
│   ├── ├── macros
│   │   ├── partials
│   └── layout.html
├── assets
│   ├── fonts
│   ├── img
│   ├── js
│   ├── sass
│   │   ├── pages
│   │   ├── sections
│   │   ├── _custom.scss
│   │   ├── _layout.scss
│   │   ├── _overrides.scss
│   │   ├── main.scss
├── .gitignore
├── .editorconfig
├── gulpfile.js
├── package-lock.json
├── package.json
├── README.md
└── .gitignore
```