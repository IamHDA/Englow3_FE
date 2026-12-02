export const supportTypeDefs = /* GraphQL */ `
 enum SupportTicketStatus { OPEN IN_PROGRESS RESOLVED CLOSED }
 type SupportTicket {
  id: ID!
  reporterId: ID!
  title: String!
  description: String!
  imageUrl: String
  status: SupportTicketStatus!
  response: String
  handledBy: ID
  createdAt: DateTime!
  updatedAt: DateTime!
  version: Int!
 }
 type SupportTicketPage { items: [SupportTicket!]! page: Int! size: Int! totalItems: Int! totalPages: Int! }
 type SupportImageUpload { imageId: ID! uploadUrl: String! contentType: String! }
 input CreateSupportTicketInput { title: String! description: String! imageId: ID }
 input HandleSupportTicketInput { status: SupportTicketStatus! response: String version: Int! }
 extend type Query {
  mySupportTickets(page: Int, size: Int): SupportTicketPage!
  adminSupportTickets(status: SupportTicketStatus, page: Int, size: Int): SupportTicketPage!
 }
 extend type Mutation {
  createSupportTicket(input: CreateSupportTicketInput!): SupportTicket!
  startSupportImageUpload(contentType: String!, contentLength: Int!): SupportImageUpload!
  handleSupportTicket(id: ID!, input: HandleSupportTicketInput!): SupportTicket!
 }
`;
