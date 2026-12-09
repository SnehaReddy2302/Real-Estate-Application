# Database Architecture

## Current status

The PostgreSQL schema is defined in `backend/prisma/schema.prisma` using Prisma. It has not been connected to the Express route implementation: route-level data currently lives in memory. There are no migration or seed files in the checked workspace, and no PostgreSQL connection was verified.

## Schema entities

The schema defines `User`, `UserProfile`, `AgentProfile`, `City`, `Locality`, `Property`, `Amenity`, `PropertyAmenity`, `PropertyImage`, `Favourite`, `Enquiry`, `EnquiryMessage`, `PropertyVisit`, `Notification`, `SubscriptionPlan`, `Subscription`, `Payment`, and `PropertyReport`.

Enums are `Role`, `ListingStatus`, `TransactionType`, `Furnishing`, `EnquiryStatus`, `VisitStatus`, and `PaymentStatus`. Primary and foreign keys as actually declared appear in the [ER diagram](architecture/database-er-diagram.md).

## Relationships and caveats

- User relations cover profiles, agent profile, properties, favourites, enquiries, visits, payments and notifications.
- Cities own localities; localities own properties.
- Property images, amenity joins, favourites, enquiries, visits and reports refer to properties.
- Enquiries have messages; payment records can refer to subscription plans.
- `Subscription.userId` and `Subscription.planId` are plain scalar fields without Prisma relations in the current schema.
- `EnquiryMessage.senderId` and `PropertyReport.reporterId` are plain scalar fields without User relations.

## Validation

`prisma validate` needs `DATABASE_URL` to be present because the datasource reads it. Set a local placeholder connection URL for schema validation; validation does not require the database server to be running. Generate migrations only after a real schema/database change is reviewed.
