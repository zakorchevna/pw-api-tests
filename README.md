# Playwright API Tests — Petstore

API test suite for [Swagger Petstore](https://petstore.swagger.io/) built with Playwright + TypeScript.

## Prerequisites

- Node.js >= 18
- npm

## Setup

1. Clone the repository
2. Install dependencies: `npm install`

## Run tests

1. All tests: `npm test`
2. Specific file: `npm test -- pet/POST/post-create-pet.spec.ts`
3. By folder: `npm test -- pet/GET`
4. List tests without running: `npm test -- --list`

## Project structure

```
tests/api/
  client/
    http-client.ts          # HttpClient with get/post/put/delete + logging
    routes.ts               # API route constants
  data/
    pet-payload.json        # Test data for pet endpoints
    order-payload.json      # Test data for store endpoints
    user-payload.json       # Test data for user endpoints
    files/pet_image.png     # Image for upload test
  fixtures.ts               # Custom Playwright fixture (api)
  pet/
    POST/                   # POST /v2/pet, uploadImage, update with form
    GET/                    # GET by id, findByStatus, findByTags
    PUT/                    # PUT /v2/pet
    DELETE/                 # DELETE /v2/pet/{petId}
  store/
    POST/                   # POST /v2/store/order
    GET/                    # GET inventory, order by id
    DELETE/                 # DELETE /v2/store/order/{orderId}
  user/
    POST/                   # POST create, createWithList, createWithArray
    GET/                    # GET by username, login, logout
    PUT/                    # PUT /v2/user/{username}
    DELETE/                 # DELETE /v2/user/{username}
```

## Configuration

- Base URL: `https://petstore.swagger.io` (set in `playwright.config.ts`)
- Test directory: `tests/api/`
- Reporter: `list`
