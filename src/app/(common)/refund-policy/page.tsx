import React from 'react'

const RefundPolicyPage = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full bg-[#9DC48F87] text-center pt-24 md:pt-[200px] pb-16">
        <div className="relative z-10 max-w-full w-[1260px] md:px-0 px-4 mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Refund Policy
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            We want you to be completely satisfied with your purchase. Review our refund policy below.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Last updated: January 2025
          </p>
        </div>
      </div>

      {/* Content section */}
      <div className="max-w-4xl mx-auto px-4 py-16">
        <div className="prose prose-lg max-w-none">
          
          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Refund Eligibility</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We offer refunds under the following conditions:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Request made within 30 days of purchase</li>
                <li>Product or service has not been used or accessed extensively</li>
                <li>Valid proof of purchase is provided</li>
                <li>Item is in original condition (for physical products)</li>
                <li>Refund request includes a valid reason</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Non-Refundable Items</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                The following items are not eligible for refunds:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Digital products that have been downloaded or accessed</li>
                <li>Customized or personalized items</li>
                <li>Services that have been fully rendered</li>
                <li>Gift cards and promotional codes</li>
                <li>Items purchased during final sale events</li>
                <li>Subscription fees after the trial period</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Refund Process</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                To request a refund, please follow these steps:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">1</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Contact Support</h4>
                    <p>Email us at refunds@company.com with your order details</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">2</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Provide Information</h4>
                    <p>Include order number, purchase date, and reason for refund</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">3</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Review Process</h4>
                    <p>We will review your request within 2-3 business days</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-blue-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-semibold">4</div>
                  <div>
                    <h4 className="font-semibold text-gray-800">Refund Processing</h4>
                    <p>Approved refunds are processed within 5-7 business days</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Processing Times</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Refund processing times vary by payment method:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Credit/Debit Cards</h4>
                  <p>3-5 business days after approval</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">PayPal</h4>
                  <p>1-2 business days after approval</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Bank Transfer</h4>
                  <p>5-7 business days after approval</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Digital Wallets</h4>
                  <p>1-3 business days after approval</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Partial Refunds</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                In certain circumstances, we may offer partial refunds:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Items returned after the standard return period</li>
                <li>Products showing signs of use or wear</li>
                <li>Services partially consumed or utilized</li>
                <li>Subscription cancellations mid-cycle (prorated refund)</li>
                <li>Damaged items that are still functional</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Exchanges and Store Credit</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                As an alternative to refunds, we also offer:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="border border-gray-200 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Product Exchanges</h4>
                  <p>Exchange for a different size, color, or model of equal value</p>
                </div>
                <div className="border border-gray-200 p-6 rounded-lg">
                  <h4 className="font-semibold text-gray-800 mb-3">Store Credit</h4>
                  <p>Receive credit for future purchases, valid for 12 months</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Shipping and Handling</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Please note our shipping and handling policy for returns:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Original shipping costs are non-refundable</li>
                <li>Return shipping costs are the customers responsibility</li>
                <li>We recommend using trackable shipping methods</li>
                <li>Items lost during return shipping are not our responsibility</li>
                <li>Free return shipping on defective or incorrect items</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Contact Information</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                For refund requests or questions about our refund policy, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Email:</strong> refunds@company.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM EST</p>
                <p><strong>Address:</strong> 123 Refund Street, Commerce City, CC 12345</p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Policy Updates</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We reserve the right to update this refund policy at any time. Changes will be effective 
                immediately upon posting on our website. We encourage you to review this policy periodically 
                to stay informed of any updates.
              </p>
              <p>
                Your continued use of our services after any changes constitutes acceptance of the updated policy.
              </p>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default RefundPolicyPage