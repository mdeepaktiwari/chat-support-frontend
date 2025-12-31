import ChatWidget from "./compoents/ChatWidget";

const App = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Welcome to Our ShopEase
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Premium products with exceptional customer support
          </p>

          <div className="bg-white rounded-lg shadow-lg p-8 mb-12">
            <h2 className="text-2xl font-semibold text-gray-800 mb-6">
              Have questions? Our AI assistant is here to help!
            </h2>
            <p className="text-gray-600 mb-6">
              Click the chat button in the bottom right to get instant answers
              about:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-left">
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-semibold text-blue-900 mb-2">
                  🚚 Shipping
                </h3>
                <p className="text-sm text-gray-700">
                  Free shipping over $50, worldwide delivery
                </p>
              </div>
              <div className="bg-green-50 p-4 rounded-lg">
                <h3 className="font-semibold text-green-900 mb-2">
                  ↩️ Returns
                </h3>
                <p className="text-sm text-gray-700">
                  30-day money-back guarantee
                </p>
              </div>
              <div className="bg-purple-50 p-4 rounded-lg">
                <h3 className="font-semibold text-purple-900 mb-2">
                  💳 Payments
                </h3>
                <p className="text-sm text-gray-700">
                  Secure checkout with all major cards
                </p>
              </div>
              <div className="bg-orange-50 p-4 rounded-lg">
                <h3 className="font-semibold text-orange-900 mb-2">
                  📞 Support
                </h3>
                <p className="text-sm text-gray-700">
                  Available Mon-Fri, 9 AM - 6 PM EST
                </p>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 text-white rounded-lg p-6">
            <h3 className="text-lg font-semibold mb-2">
              Try the chat widget now!
            </h3>
          </div>
        </div>
      </div>

      <ChatWidget />
    </div>
  );
};

export default App;
