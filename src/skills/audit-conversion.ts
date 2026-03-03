/**
 * Audit Conversion Skill
 * Validates Astro components against conversion best practices.
 */

export interface AuditResult {
    score: number; // 0-100
    feedback: string[];
    passed: boolean;
}

export const auditComponent = (html: string): AuditResult => {
    const feedback: string[] = [];
    let score = 100;

    // Check for CTA
    if (!html.includes('<button') && !html.includes('<a')) {
        feedback.push('Missing Call to Action (CTA)');
        score -= 30;
    }

    // Check for social proof
    if (!/review|testimonial|client|trusted/i.test(html)) {
        feedback.push('No social proof detected (testimonials, logos, etc.)');
        score -= 20;
    }

    // Check for Brand Colors
    if (!html.includes('brand-primary') && !html.includes('brand-secondary')) {
        feedback.push('Component does not use "Amanecer" brand colors (brand-primary/brand-secondary)');
        score -= 15;
    }

    // Check for Headlines
    if (!html.includes('<h1')) {
        feedback.push('Missing H1 headline for SEO and clarity');
        score -= 25;
    }

    return {
        score: Math.max(0, score),
        feedback,
        passed: score >= 70
    };
};
