# Property Listing Workflow

```mermaid
flowchart TD
  Owner[Owner / Agent] --> Login[Register or login]
  Login --> Token[Receive access JWT]
  Token --> Form[Complete post-property form]
  Form --> Upload[Image URL list may be supplied<br/>No upload endpoint]
  Upload --> Submit[POST /api/properties]
  Submit --> Auth[JWT and role checks<br/>OWNER / AGENT / ADMIN]
  Auth --> Validate[Zod validation]
  Validate --> Store[(In-memory properties array)]
  Store --> Pending[Status set to PENDING_APPROVAL]
  Pending -. no admin approve/reject route .-> Admin[Approval is not implemented]
  Sample[Preloaded sample listing] --> Published[PUBLISHED record]
  Published --> Search[GET /api/properties]
  Search --> Buyer[Buyer views property]
  Buyer --> Enquiry[POST /api/enquiries]
  Enquiry --> EnquiryStore[(In-memory enquiries array)]
```

Newly posted properties remain `PENDING_APPROVAL`; the public list endpoint filters to `PUBLISHED` only, and the current API has no approval route. Runtime data disappears on server restart. Property image upload and persistent storage are not implemented.
