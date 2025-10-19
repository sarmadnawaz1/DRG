/**
 * DRG Metrics Aggregator Script
 * Aggregates and analyzes marketing metrics from multiple platforms
 * Used by the Weekly Seller Ad Report automation
 */

class MetricsAggregator {
    constructor() {
        this.metrics = {
            googleAds: {},
            youtube: {},
            instagram: {},
            facebook: {},
            gmb: {}
        };
        this.insights = [];
        this.topCreatives = [];
    }

    /**
     * Aggregate metrics from all platforms
     * @param {Object} platformData - Data from all marketing platforms
     * @returns {Object} Aggregated metrics and insights
     */
    aggregateMetrics(platformData) {
        try {
            // Process Google Ads metrics
            this.processGoogleAdsMetrics(platformData.googleAds);
            
            // Process YouTube metrics
            this.processYouTubeMetrics(platformData.youtube);
            
            // Process Instagram metrics
            this.processInstagramMetrics(platformData.instagram);
            
            // Process Facebook metrics
            this.processFacebookMetrics(platformData.facebook);
            
            // Process GMB metrics
            this.processGMBMetrics(platformData.gmb);
            
            // Generate insights
            this.generateInsights();
            
            // Identify top creatives
            this.identifyTopCreatives();
            
            return {
                metrics: this.metrics,
                insights: this.insights,
                topCreatives: this.topCreatives,
                summary: this.generateSummary()
            };
            
        } catch (error) {
            console.error('Error aggregating metrics:', error);
            throw error;
        }
    }

    /**
     * Process Google Ads metrics
     * @param {Object} data - Google Ads data
     */
    processGoogleAdsMetrics(data) {
        this.metrics.googleAds = {
            impressions: parseInt(data.impressions) || 0,
            clicks: parseInt(data.clicks) || 0,
            cost: parseFloat(data.cost) || 0,
            conversions: parseInt(data.conversions) || 0,
            ctr: this.calculateCTR(data.clicks, data.impressions),
            cpc: this.calculateCPC(data.cost, data.clicks),
            conversionRate: this.calculateConversionRate(data.conversions, data.clicks),
            costPerConversion: this.calculateCostPerConversion(data.cost, data.conversions)
        };
    }

    /**
     * Process YouTube metrics
     * @param {Object} data - YouTube data
     */
    processYouTubeMetrics(data) {
        this.metrics.youtube = {
            views: parseInt(data.views) || 0,
            engagement: parseFloat(data.engagement) || 0,
            subscribers: parseInt(data.subscribers) || 0,
            watchTime: data.watchTime || '0:00',
            likes: parseInt(data.likes) || 0,
            comments: parseInt(data.comments) || 0,
            shares: parseInt(data.shares) || 0
        };
    }

    /**
     * Process Instagram metrics
     * @param {Object} data - Instagram data
     */
    processInstagramMetrics(data) {
        this.metrics.instagram = {
            reach: parseInt(data.reach) || 0,
            engagement: parseFloat(data.engagement) || 0,
            followers: parseInt(data.followers) || 0,
            profileVisits: parseInt(data.profileVisits) || 0,
            websiteClicks: parseInt(data.websiteClicks) || 0,
            emailClicks: parseInt(data.emailClicks) || 0,
            phoneClicks: parseInt(data.phoneClicks) || 0
        };
    }

    /**
     * Process Facebook metrics
     * @param {Object} data - Facebook data
     */
    processFacebookMetrics(data) {
        this.metrics.facebook = {
            reach: parseInt(data.reach) || 0,
            engagement: parseFloat(data.engagement) || 0,
            followers: parseInt(data.followers) || 0,
            pageViews: parseInt(data.pageViews) || 0,
            postEngagements: parseInt(data.postEngagements) || 0,
            linkClicks: parseInt(data.linkClicks) || 0,
            videoViews: parseInt(data.videoViews) || 0
        };
    }

    /**
     * Process GMB metrics
     * @param {Object} data - GMB data
     */
    processGMBMetrics(data) {
        this.metrics.gmb = {
            views: parseInt(data.views) || 0,
            actions: parseInt(data.actions) || 0,
            reviews: parseInt(data.reviews) || 0,
            calls: parseInt(data.calls) || 0,
            directionRequests: parseInt(data.directionRequests) || 0,
            websiteClicks: parseInt(data.websiteClicks) || 0,
            photoViews: parseInt(data.photoViews) || 0
        };
    }

    /**
     * Calculate Click-Through Rate
     * @param {number} clicks - Number of clicks
     * @param {number} impressions - Number of impressions
     * @returns {number} CTR percentage
     */
    calculateCTR(clicks, impressions) {
        if (!impressions || impressions === 0) return 0;
        return ((clicks / impressions) * 100).toFixed(2);
    }

    /**
     * Calculate Cost Per Click
     * @param {number} cost - Total cost
     * @param {number} clicks - Number of clicks
     * @returns {number} CPC
     */
    calculateCPC(cost, clicks) {
        if (!clicks || clicks === 0) return 0;
        return (cost / clicks).toFixed(2);
    }

    /**
     * Calculate Conversion Rate
     * @param {number} conversions - Number of conversions
     * @param {number} clicks - Number of clicks
     * @returns {number} Conversion rate percentage
     */
    calculateConversionRate(conversions, clicks) {
        if (!clicks || clicks === 0) return 0;
        return ((conversions / clicks) * 100).toFixed(2);
    }

    /**
     * Calculate Cost Per Conversion
     * @param {number} cost - Total cost
     * @param {number} conversions - Number of conversions
     * @returns {number} Cost per conversion
     */
    calculateCostPerConversion(cost, conversions) {
        if (!conversions || conversions === 0) return 0;
        return (cost / conversions).toFixed(2);
    }

    /**
     * Generate insights based on metrics
     */
    generateInsights() {
        this.insights = [];

        // Google Ads insights
        if (this.metrics.googleAds.ctr > 3) {
            this.insights.push(`Google Ads CTR of ${this.metrics.googleAds.ctr}% is above industry average - great ad relevance!`);
        } else if (this.metrics.googleAds.ctr < 1) {
            this.insights.push(`Google Ads CTR of ${this.metrics.googleAds.ctr}% is below average - consider ad optimization`);
        }

        if (this.metrics.googleAds.conversionRate > 5) {
            this.insights.push(`Google Ads conversion rate of ${this.metrics.googleAds.conversionRate}% is excellent!`);
        }

        // YouTube insights
        if (this.metrics.youtube.engagement > 5) {
            this.insights.push(`YouTube engagement of ${this.metrics.youtube.engagement}% is strong - content is resonating!`);
        }

        if (this.metrics.youtube.subscribers > 0) {
            this.insights.push(`Gained ${this.metrics.youtube.subscribers} new YouTube subscribers this week`);
        }

        // Instagram insights
        if (this.metrics.instagram.engagement > 3) {
            this.insights.push(`Instagram engagement of ${this.metrics.instagram.engagement}% is above average`);
        }

        if (this.metrics.instagram.profileVisits > 100) {
            this.insights.push(`High Instagram profile visits (${this.metrics.instagram.profileVisits}) - strong brand awareness`);
        }

        // Facebook insights
        if (this.metrics.facebook.engagement > 2) {
            this.insights.push(`Facebook engagement of ${this.metrics.facebook.engagement}% is performing well`);
        }

        // GMB insights
        if (this.metrics.gmb.actions > 50) {
            this.insights.push(`High GMB actions (${this.metrics.gmb.actions}) - strong local presence`);
        }

        if (this.metrics.gmb.calls > 20) {
            this.insights.push(`Generated ${this.metrics.gmb.calls} calls through GMB - excellent local engagement`);
        }

        // Overall performance insights
        const totalReach = this.metrics.instagram.reach + this.metrics.facebook.reach;
        if (totalReach > 10000) {
            this.insights.push(`Combined social media reach of ${totalReach.toLocaleString()} is strong`);
        }

        const totalCost = this.metrics.googleAds.cost;
        const totalConversions = this.metrics.googleAds.conversions;
        if (totalCost > 0 && totalConversions > 0) {
            const costPerConversion = totalCost / totalConversions;
            if (costPerConversion < 100) {
                this.insights.push(`Cost per conversion of $${costPerConversion.toFixed(2)} is efficient`);
            }
        }
    }

    /**
     * Identify top performing creatives
     */
    identifyTopCreatives() {
        this.topCreatives = [];

        // This would typically come from creative performance data
        // For now, we'll use placeholder data
        this.topCreatives = [
            "123 Main Street Property Tour - 15,000 views, 8.5% engagement",
            "Santa Cruz Market Update - 12,000 views, 7.2% engagement",
            "First Time Buyer Guide - 10,000 views, 6.8% engagement"
        ];
    }

    /**
     * Generate summary of all metrics
     * @returns {Object} Summary data
     */
    generateSummary() {
        return {
            totalImpressions: this.metrics.googleAds.impressions,
            totalClicks: this.metrics.googleAds.clicks,
            totalCost: this.metrics.googleAds.cost,
            totalConversions: this.metrics.googleAds.conversions,
            totalViews: this.metrics.youtube.views,
            totalReach: this.metrics.instagram.reach + this.metrics.facebook.reach,
            totalEngagement: (this.metrics.instagram.engagement + this.metrics.facebook.engagement) / 2,
            totalActions: this.metrics.gmb.actions,
            totalCalls: this.metrics.gmb.calls
        };
    }

    /**
     * Generate next steps based on performance
     * @returns {Array} Array of next steps
     */
    generateNextSteps() {
        const nextSteps = [];

        // Google Ads next steps
        if (this.metrics.googleAds.ctr < 2) {
            nextSteps.push("Optimize Google Ads headlines and descriptions to improve CTR");
        }

        if (this.metrics.googleAds.conversionRate < 3) {
            nextSteps.push("Review and optimize landing pages for better conversion rates");
        }

        // YouTube next steps
        if (this.metrics.youtube.engagement < 4) {
            nextSteps.push("Create more engaging YouTube content with better hooks and calls-to-action");
        }

        // Instagram next steps
        if (this.metrics.instagram.engagement < 3) {
            nextSteps.push("Increase Instagram posting frequency and improve content quality");
        }

        // Facebook next steps
        if (this.metrics.facebook.engagement < 2) {
            nextSteps.push("Optimize Facebook content for better engagement");
        }

        // GMB next steps
        if (this.metrics.gmb.actions < 30) {
            nextSteps.push("Optimize GMB profile and increase local SEO efforts");
        }

        // General next steps
        nextSteps.push("Continue monitoring performance and adjust strategies based on data");
        nextSteps.push("A/B test different creative variations to improve performance");

        return nextSteps;
    }

    /**
     * Format metrics for email template
     * @returns {Object} Formatted metrics for email
     */
    formatForEmail() {
        return {
            google_ads_impressions: this.metrics.googleAds.impressions.toLocaleString(),
            google_ads_clicks: this.metrics.googleAds.clicks.toLocaleString(),
            google_ads_cost: this.metrics.googleAds.cost.toFixed(2),
            google_ads_conversions: this.metrics.googleAds.conversions.toLocaleString(),
            google_ads_ctr: this.metrics.googleAds.ctr,
            google_ads_cpc: this.metrics.googleAds.cpc,
            youtube_views: this.metrics.youtube.views.toLocaleString(),
            youtube_engagement: this.metrics.youtube.engagement,
            youtube_subscribers: this.metrics.youtube.subscribers.toLocaleString(),
            youtube_watch_time: this.metrics.youtube.watchTime,
            instagram_reach: this.metrics.instagram.reach.toLocaleString(),
            instagram_engagement: this.metrics.instagram.engagement,
            instagram_followers: this.metrics.instagram.followers.toLocaleString(),
            instagram_profile_visits: this.metrics.instagram.profileVisits.toLocaleString(),
            facebook_reach: this.metrics.facebook.reach.toLocaleString(),
            facebook_engagement: this.metrics.facebook.engagement,
            facebook_followers: this.metrics.facebook.followers.toLocaleString(),
            facebook_page_views: this.metrics.facebook.pageViews.toLocaleString(),
            gmb_views: this.metrics.gmb.views.toLocaleString(),
            gmb_actions: this.metrics.gmb.actions.toLocaleString(),
            gmb_reviews: this.metrics.gmb.reviews.toLocaleString(),
            gmb_calls: this.metrics.gmb.calls.toLocaleString(),
            top_creatives: this.topCreatives.join('\n• '),
            key_insights: this.insights.join('\n• '),
            next_steps: this.generateNextSteps().join('\n• ')
        };
    }
}

// Export for use in n8n workflow
module.exports = MetricsAggregator;

// Example usage:
/*
const aggregator = new MetricsAggregator();
const platformData = {
    googleAds: { impressions: 50000, clicks: 1500, cost: 3000, conversions: 45 },
    youtube: { views: 25000, engagement: 6.5, subscribers: 150, watchTime: '2:30:45' },
    instagram: { reach: 15000, engagement: 4.2, followers: 2500, profileVisits: 800 },
    facebook: { reach: 12000, engagement: 3.8, followers: 1800, pageViews: 2000 },
    gmb: { views: 5000, actions: 120, reviews: 8, calls: 25 }
};

const result = aggregator.aggregateMetrics(platformData);
const emailData = aggregator.formatForEmail();
console.log(emailData);
*/
