const Customer = require('../models/customer');
const Campaign = require('../models/campaign');

class CampaignService {
  // Simulate a vendor API for message delivery
  async sendMessage(customer, message) {
    return new Promise((resolve) => {
      setTimeout(() => {
        // Simulate 90% success rate
        const success = Math.random() < 0.9;
        resolve(success);
      }, 100); // Simulate network delay
    });
  }

  // Process personalized message
  personalizeMessage(message, customer) {
    return message.replace(/{firstName}/g, customer.firstName)
                 .replace(/{lastName}/g, customer.lastName)
                 .replace(/{email}/g, customer.email);
  }

  // Process campaign delivery
  async processCampaign(campaignId, query, message) {
    try {
      const batchSize = 100;
      let processed = 0;
      let delivered = 0;
      let failed = 0;

      // Update campaign status to processing
      await Campaign.findByIdAndUpdate(campaignId, { status: 'processing' });

      // Process customers in batches
      const cursor = Customer.find(query).cursor();
      const batch = [];

      for await (const customer of cursor) {
        batch.push(customer);
        processed++;

        if (batch.length === batchSize) {
          const results = await this.processBatch(batch, message);
          delivered += results.delivered;
          failed += results.failed;
          batch.length = 0;

          // Update campaign stats
          await Campaign.findByIdAndUpdate(campaignId, {
            $set: {
              'stats.delivered': delivered,
              'stats.failed': failed
            }
          });
        }
      }

      // Process remaining customers
      if (batch.length > 0) {
        const results = await this.processBatch(batch, message);
        delivered += results.delivered;
        failed += results.failed;
      }

      // Update campaign status to completed
      await Campaign.findByIdAndUpdate(campaignId, {
        status: 'completed',
        'stats.delivered': delivered,
        'stats.failed': failed
      });

      // Publish completion event
      await publishMessage(channels.CAMPAIGN_COMPLETED, {
        campaignId,
        stats: { delivered, failed }
      });

    } catch (error) {
      console.error('Error processing campaign:', error);
      await Campaign.findByIdAndUpdate(campaignId, { status: 'failed' });
    }
  }

  // Process a batch of customers
  async processBatch(customers, message) {
    const results = await Promise.all(
      customers.map(async (customer) => {
        try {
          const personalizedMessage = this.personalizeMessage(message, customer);
          const success = await this.sendMessage(customer, personalizedMessage);

          // Publish delivery status
          await publishMessage(channels.DELIVERY_STATUS, {
            customerId: customer._id,
            status: success ? 'delivered' : 'failed'
          });

          return success ? 'delivered' : 'failed';
        } catch (error) {
          console.error('Error sending message:', error);
          return 'failed';
        }
      })
    );

    return {
      delivered: results.filter(r => r === 'delivered').length,
      failed: results.filter(r => r === 'failed').length
    };
  }
}

module.exports = new CampaignService();