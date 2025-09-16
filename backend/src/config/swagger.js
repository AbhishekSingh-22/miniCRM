const swaggerDocument = {
  openapi: '3.0.0',
  info: {
    title: 'MiniCRM API',
    version: '1.0.0',
    description: 'API documentation for MiniCRM platform'
  },
  servers: [
    {
      url: 'http://localhost:5000',
      description: 'Development server'
    }
  ],
  components: {
    schemas: {
      Customer: {
        type: 'object',
        properties: {
          firstName: { type: 'string' },
          lastName: { type: 'string' },
          email: { type: 'string', format: 'email' },
          phone: { type: 'string' },
          totalSpent: { type: 'number' },
          totalVisits: { type: 'number' },
          lastVisit: { type: 'string', format: 'date-time' },
          tags: { 
            type: 'array',
            items: { type: 'string' }
          },
          status: { 
            type: 'string',
            enum: ['active', 'inactive']
          }
        },
        required: ['firstName', 'lastName', 'email']
      },
      Order: {
        type: 'object',
        properties: {
          customerId: { type: 'string' },
          orderNumber: { type: 'string' },
          items: {
            type: 'array',
            items: {
              type: 'object',
              properties: {
                name: { type: 'string' },
                quantity: { type: 'integer', minimum: 1 },
                price: { type: 'number', minimum: 0 }
              }
            }
          },
          totalAmount: { type: 'number' },
          status: {
            type: 'string',
            enum: ['pending', 'processing', 'completed', 'cancelled']
          },
          paymentStatus: {
            type: 'string',
            enum: ['pending', 'paid', 'failed', 'refunded']
          }
        },
        required: ['customerId', 'items']
      }
    }
  },
  paths: {
    '/api/customers': {
      post: {
        summary: 'Create a new customer',
        tags: ['Customers'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Customer'
              }
            }
          }
        },
        responses: {
          201: {
            description: 'Customer created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Customer'
                }
              }
            }
          }
        }
      },
      get: {
        summary: 'Get all customers',
        tags: ['Customers'],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 }
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 10 }
          }
        ],
        responses: {
          200: {
            description: 'List of customers',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    customers: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/Customer'
                      }
                    },
                    totalPages: { type: 'integer' },
                    currentPage: { type: 'integer' }
                  }
                }
              }
            }
          }
        }
      }
    },
    '/api/orders': {
      post: {
        summary: 'Create a new order',
        tags: ['Orders'],
        requestBody: {
          required: true,
          content: {
            'application/json': {
              schema: {
                $ref: '#/components/schemas/Order'
              }
            }
          }
        },
        responses: {
          201: {
            description: 'Order created successfully',
            content: {
              'application/json': {
                schema: {
                  $ref: '#/components/schemas/Order'
                }
              }
            }
          }
        }
      },
      get: {
        summary: 'Get all orders',
        tags: ['Orders'],
        parameters: [
          {
            name: 'page',
            in: 'query',
            schema: { type: 'integer', default: 1 }
          },
          {
            name: 'limit',
            in: 'query',
            schema: { type: 'integer', default: 10 }
          },
          {
            name: 'customerId',
            in: 'query',
            schema: { type: 'string' }
          }
        ],
        responses: {
          200: {
            description: 'List of orders',
            content: {
              'application/json': {
                schema: {
                  type: 'object',
                  properties: {
                    orders: {
                      type: 'array',
                      items: {
                        $ref: '#/components/schemas/Order'
                      }
                    },
                    totalPages: { type: 'integer' },
                    currentPage: { type: 'integer' }
                  }
                }
              }
            }
          }
        }
      }
    }
  }
};

module.exports = swaggerDocument;