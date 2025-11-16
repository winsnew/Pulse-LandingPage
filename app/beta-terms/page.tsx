"use client"

export default function PulseBetaTerms() {
  return (
    <div className="max-w-4xl mx-auto p-6 shadow-md rounded-lg">
      {/* Header Section */}
      <section className="mb-8 relative pt-20 overflow-hidden">
        <h1 className="text-4xl sm:text-6xl font-semibold mb-5 bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent">
          Pulse Beta Terms
        </h1>
        <p className="text-gray-500 text-sm font-semibold">
          Welcome to the Pulse private beta. By joining, you agree to the following:
        </p>
      </section>

      {/* Beta Software Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          1. Beta Software
        </h2>
        <p className="text-gray-500 text-sm">
          Pulse is in beta. Features may change, bugs may appear, and downtime may happen. Use at your own risk.
        </p>
      </section>

      {/* Confidentiality Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          2. Confidentiality
        </h2>
        <p className="text-gray-500 text-sm">
          Please don't share screenshots, content, or details of the beta publicly without our approval.
        </p>
      </section>

      {/* Feedback Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          3. Feedback
        </h2>
        <p className="text-gray-500 text-sm">
          Any feedback you provide (bug reports, suggestions, etc.) may be used by Pulse without restriction or compensation.
        </p>
      </section>

      {/* Intellectual Property Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          4. Intellectual Property
        </h2>
        <p className="text-gray-500 text-sm">
          All rights in Pulse and its technology remain with PulseNow Platform, Inc. You're granted a limited license to use the beta for testing purposes only.
        </p>
      </section>

      {/* No Warranties Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          5. No Warranties
        </h2>
        <p className="text-gray-500 text-sm">
          The beta is provided "as is." Pulse disclaims all warranties, express or implied.
        </p>
      </section>

      {/* Limitation of Liability Section */}
      <section className="mb-8 relative">
        <h2 className="text-2xl font-semibold bg-gradient-to-r from-white to-gray-500 bg-clip-text text-transparent mb-4">
          6. Limitation of Liability
        </h2>
        <p className="text-gray-500 text-sm">
          Pulse's total liability to you is capped at $1.
        </p>
      </section>

      {/* Agreement Section */}
      <section className="mb-8 relative">
        <div className="border-t border-gray-700 pt-6 mt-8">
          <p className="text-gray-500 text-sm font-semibold text-center">
            By checking the box and creating your account, you confirm that you've read and agree to these terms.
          </p>
        </div>
      </section>

      {/* Warning Notice */}
      <section className="mt-12 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <svg className="h-5 w-5 text-yellow-500" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
            </svg>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-400">Beta Program Notice</h3>
            <div className="mt-2 text-sm text-yellow-300">
              <p>
                This is a private beta program. The software is experimental and may contain issues. 
                Your participation helps us improve Pulse, but please use with caution.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}