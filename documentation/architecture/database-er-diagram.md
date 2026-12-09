# Database ER Diagram

Derived from the current `backend/prisma/schema.prisma`. Fields shown are identifiers/relationship keys; this is not evidence that the API currently persists these records.

```mermaid
erDiagram
  USER {
    string id PK
    string email UK
    string phone UK
    string role
    string passwordHash
  }
  USER_PROFILE {
    string id PK
    string userId FK_UK
    string avatarUrl
  }
  AGENT_PROFILE {
    string id PK
    string userId FK_UK
    string agencyName
    boolean verified
  }
  CITY {
    string id PK
    string name UK
    string slug UK
  }
  LOCALITY {
    string id PK
    string cityId FK
    string name
    string slug
  }
  PROPERTY {
    string id PK
    string slug UK
    string ownerId FK
    string localityId FK
    string transactionType
    string status
    int price
  }
  PROPERTY_IMAGE {
    string id PK
    string propertyId FK
    string url
  }
  AMENITY {
    string id PK
    string name UK
  }
  PROPERTY_AMENITY {
    string propertyId PK_FK
    string amenityId PK_FK
  }
  FAVOURITE {
    string userId PK_FK
    string propertyId PK_FK
  }
  ENQUIRY {
    string id PK
    string propertyId FK
    string userId FK
    string status
  }
  ENQUIRY_MESSAGE {
    string id PK
    string enquiryId FK
    string senderId
  }
  PROPERTY_VISIT {
    string id PK
    string propertyId FK
    string userId FK
    datetime date
    string status
  }
  NOTIFICATION {
    string id PK
    string userId FK
    boolean read
  }
  SUBSCRIPTION_PLAN {
    string id PK
    int price
  }
  SUBSCRIPTION {
    string id PK
    string userId
    string planId
  }
  PAYMENT {
    string id PK
    string userId FK
    string planId FK
    int amount
    string status
  }
  PROPERTY_REPORT {
    string id PK
    string propertyId FK
    string reporterId
    boolean resolved
  }

  USER ||--o| USER_PROFILE : has
  USER ||--o| AGENT_PROFILE : has
  USER ||--o{ PROPERTY : owns
  CITY ||--o{ LOCALITY : contains
  LOCALITY ||--o{ PROPERTY : locates
  PROPERTY ||--o{ PROPERTY_IMAGE : has
  PROPERTY ||--o{ PROPERTY_AMENITY : tagged
  AMENITY ||--o{ PROPERTY_AMENITY : assigned
  USER ||--o{ FAVOURITE : saves
  PROPERTY ||--o{ FAVOURITE : saved_by
  USER ||--o{ ENQUIRY : creates
  PROPERTY ||--o{ ENQUIRY : receives
  ENQUIRY ||--o{ ENQUIRY_MESSAGE : contains
  USER ||--o{ PROPERTY_VISIT : requests
  PROPERTY ||--o{ PROPERTY_VISIT : scheduled_for
  USER ||--o{ NOTIFICATION : receives
  USER ||--o{ PAYMENT : makes
  SUBSCRIPTION_PLAN o|--o{ PAYMENT : chosen_for
  PROPERTY ||--o{ PROPERTY_REPORT : reported
```

`Subscription.userId` and `Subscription.planId`, `EnquiryMessage.senderId`, and `PropertyReport.reporterId` are scalar fields without declared foreign-key relations in the schema. `Subscription` therefore has no relationship edge above. No `Project`, `Builder`, `PropertyVideo`, `SavedSearch`, or standalone `Message` model exists in this schema.
