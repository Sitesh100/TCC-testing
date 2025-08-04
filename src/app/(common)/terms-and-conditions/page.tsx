import React from 'react'

const TermsAndConditionPage = () => {
  return (
    <div>
      {/* Hero section */}
      <div className="hero w-full bg-[#9DC48F87] text-center pt-24 md:pt-[200px] pb-16">
        <div className="relative z-10 max-w-full w-[1260px] md:px-0 px-4 mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-6">
            Terms & Conditions
          </h1>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Please read these terms and conditions carefully before using our services.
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
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Agreement to Terms</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                By accessing and using our website and services, you accept and agree to be bound by the 
                terms and provision of this agreement. If you do not agree to abide by the above, please 
                do not use this service.
              </p>
              <p>
                These terms and conditions govern your use of our website, products, and services. Your 
                continued use of our services constitutes acceptance of these terms.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Use License</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Permission is granted to temporarily download one copy of our materials for personal, 
                non-commercial transitory viewing only. This is the grant of a license, not a transfer of title, and under this license you may not:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Modify or copy the materials</li>
                <li>Use the materials for any commercial purpose or for any public display</li>
                <li>Attempt to reverse engineer any software contained on our website</li>
                <li>Remove any copyright or other proprietary notations from the materials</li>
              </ul>
              <p>
                This license shall automatically terminate if you violate any of these restrictions and 
                may be terminated by us at any time. Upon terminating your viewing of these materials or 
                upon the termination of this license, you must destroy any downloaded materials.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">User Accounts</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                When you create an account with us, you must provide information that is accurate, 
                complete, and current at all times. You are responsible for safeguarding the password 
                and for all activities that occur under your account.
              </p>
              <div className="bg-amber-50 border-l-4 border-amber-400 p-6">
                <h4 className="font-semibold text-amber-800 mb-2">Account Responsibilities:</h4>
                <ul className="list-disc pl-6 space-y-1 text-amber-700">
                  <li>Maintain the confidentiality of your login credentials</li>
                  <li>Notify us immediately of any unauthorized use of your account</li>
                  <li>Ensure all account information is accurate and up-to-date</li>
                  <li>Use your account only for lawful purposes</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Prohibited Uses</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                You may not use our services for any of the following purposes:
              </p>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-red-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Illegal Activities</h4>
                  <ul className="list-disc pl-4 space-y-1 text-red-700 text-sm">
                    <li>Violating laws or regulations</li>
                    <li>Infringing intellectual property rights</li>
                    <li>Fraud or deceptive practices</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Harmful Content</h4>
                  <ul className="list-disc pl-4 space-y-1 text-red-700 text-sm">
                    <li>Harassment or abuse</li>
                    <li>Spam or unsolicited communications</li>
                    <li>Malicious software or code</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">System Abuse</h4>
                  <ul className="list-disc pl-4 space-y-1 text-red-700 text-sm">
                    <li>Unauthorized access attempts</li>
                    <li>Overloading our systems</li>
                    <li>Circumventing security measures</li>
                  </ul>
                </div>
                <div className="bg-red-50 p-6 rounded-lg">
                  <h4 className="font-semibold text-red-800 mb-3">Commercial Misuse</h4>
                  <ul className="list-disc pl-4 space-y-1 text-red-700 text-sm">
                    <li>Unauthorized commercial use</li>
                    <li>Reselling our services</li>
                    <li>Creating competing services</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Service Availability</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We strive to provide uninterrupted service, but we cannot guarantee 100% uptime. 
                Our services may be temporarily unavailable due to:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Scheduled maintenance and updates</li>
                <li>Technical difficulties or system failures</li>
                <li>Internet service provider issues</li>
                <li>Force majeure events beyond our control</li>
              </ul>
              <p>
                We will make reasonable efforts to provide advance notice of planned maintenance 
                whenever possible.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Payment Terms</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                All fees and charges are non-refundable except as expressly stated in our refund policy. 
                Payment terms include:
              </p>
              <div className="bg-blue-50 p-6 rounded-lg space-y-4">
                <div>
                  <h4 className="font-semibold text-blue-800">Subscription Services</h4>
                  <p className="text-blue-700">Billed monthly or annually in advance. Auto-renewal unless cancelled.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800">One-time Purchases</h4>
                  <p className="text-blue-700">Payment required at time of purchase. No recurring charges.</p>
                </div>
                <div>
                  <h4 className="font-semibold text-blue-800">Late Payments</h4>
                  <p className="text-blue-700">Service may be suspended for overdue accounts. Additional fees may apply.</p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Intellectual Property</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                The service and its original content, features, and functionality are and will remain 
                the exclusive property of our company and its licensors. The service is protected by 
                copyright, trademark, and other laws.
              </p>
              <div className="border-l-4 border-gray-400 pl-6">
                <p className="italic">
                  Our trademarks and trade dress may not be used in connection with any product 
                  or service without our prior written consent.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Privacy Policy</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Your privacy is important to us. Our Privacy Policy explains how we collect, use, and 
                protect your information when you use our services. By using our services, you agree 
                to the collection and use of information in accordance with our Privacy Policy.
              </p>
              <p>
                Please review our Privacy Policy, which also governs your use of our services, to 
                understand our practices.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Disclaimer</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                The information on this website is provided on an &quot;as is&quot; basis. To the fullest extent 
                permitted by law, this company:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Excludes all representations and warranties relating to this website and its contents</li>
                <li>Excludes all liability for damages arising out of or in connection with your use of this website</li>
                <li>Does not warrant that the service will be uninterrupted or error-free</li>
                <li>Makes no guarantees about the accuracy or completeness of content</li>
              </ul>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Limitation of Liability</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                In no event shall our company, nor its directors, employees, partners, agents, suppliers, 
                or affiliates, be liable for any indirect, incidental, special, consequential, or punitive 
                damages, including without limitation, loss of profits, data, use, goodwill, or other 
                intangible losses, resulting from your use of the service.
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p className="font-semibold text-gray-800 mb-2">Maximum Liability:</p>
                <p>
                  Our total liability to you for all damages, losses, and causes of action shall not 
                  exceed the amount you paid to us in the 12 months prior to the claim.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Termination</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We may terminate or suspend your account and bar access to the service immediately, 
                without prior notice or liability, under our sole discretion, for any reason whatsoever 
                and without limitation, including but not limited to a breach of the terms.
              </p>
              <p>
                If you wish to terminate your account, you may simply discontinue using the service 
                or contact us to close your account.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Governing Law</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                These terms and conditions are governed by and construed in accordance with the laws 
                of [Your State/Country] and you irrevocably submit to the exclusive jurisdiction of 
                the courts in that state or location.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Changes to Terms</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                We reserve the right, at our sole discretion, to modify or replace these terms at any time. 
                If a revision is material, we will provide at least 30 days notice prior to any new terms 
                taking effect.
              </p>
              <p>
                What constitutes a material change will be determined at our sole discretion. By continuing 
                to access or use our service after any revisions become effective, you agree to be bound 
                by the revised terms.
              </p>
            </div>
          </section>

          <section className="mb-12">
            <h2 className="text-3xl font-semibold text-gray-800 mb-6">Contact Information</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                If you have any questions about these Terms and Conditions, please contact us:
              </p>
              <div className="bg-gray-50 p-6 rounded-lg">
                <p><strong>Email:</strong> legal@company.com</p>
                <p><strong>Phone:</strong> +1 (555) 123-4567</p>
                <p><strong>Address:</strong> 123 Legal Street, Terms City, TC 12345</p>
                <p><strong>Business Hours:</strong> Monday - Friday, 9:00 AM - 5:00 PM EST</p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  )
}

export default TermsAndConditionPage