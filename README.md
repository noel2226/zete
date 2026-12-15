# Zete (ዘተ)

**Education news, scholarships, and community discussions.**

## About

Zete is a nonprofit community where people follow education news,
find scholarships, and discuss what they are learning.

## Why Zete?

Friends and people in our network frequently ask where to find
scholarships and how to apply.

Although valuable information exists, it is often
scattered across websites and personal networks.

Zete brings this information together and creates
a community where people can share education updates and scholarships,
exchange experiences, and help one another succeed.

## Core Features

- News articles with author attribution and optional source links
- Searchable scholarship listings with eligibility details and application links
- User accounts and profiles
- Community discussions
- Comments and knowledge sharing
- Separate forms for publishing news and submitting scholarships

## Database setup

With Zete's users table in place, run the schema to create the News and
Scholarships tables. On an installation that still uses the original listings
table, run the rename migration first to preserve the listings and their IDs.

```sh
psql -d YOUR_DATABASE -v ON_ERROR_STOP=1 -f Database/migrations/001_rename_scholarships.sql
psql -d YOUR_DATABASE -v ON_ERROR_STOP=1 -f Database/schema.sql
```

## Technology Stack

- React
- JavaScript
- Node.js
- Express.js
- PostgreSQL
- Git and GitHub

## Mission

To make education news and scholarships more accessible through
knowledge sharing, collaboration, and community.
