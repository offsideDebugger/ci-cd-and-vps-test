# vps-test-ig

A test project for deploying and testing a server on a Virtual Machine (VM).

## Purpose

This project was created to practice deploying a server application on a VM and verify its functionality in a production-like environment.

## Installation

To install dependencies:

```bash
bun install
```

## Running Locally

To run:

```bash
bun run index.ts
```

## Docker Deployment

The project includes Docker configuration for containerized deployment:

```bash
docker-compose up -d
```

This project was created using `bun init` in bun v1.2.17. [Bun](https://bun.sh) is a fast all-in-one JavaScript runtime.
