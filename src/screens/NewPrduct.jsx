 <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4">
      <div className="bg-white rounded-2xl shadow-lg overflow-hidden grid md:grid-cols-2 max-w-5xl w-full">
        {/* Left: Product Image */}
        <div className="relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Right: Product Details */}
        <div className="p-8 flex flex-col justify-between">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900 mb-2">
              {product.name}
            </h2>
            <div className="text-sm font-medium text-blue-600 mb-4 uppercase">
              {product.category}
            </div>
            <p className="text-gray-600 leading-relaxed mb-6">
              {product.description}
            </p>
            <div className="text-2xl font-bold text-blue-800 mb-6">
              ₦{product.price.toLocaleString()}
            </div>

            {/* Quantity Counter */}
            <div className="flex items-center space-x-6 mb-6">
              <span className="text-gray-700 font-medium">Quantity:</span>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-bold text-lg hover:bg-gray-300"
                >
                  -
                </button>
                <span className="text-xl font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  className="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg font-bold text-lg hover:bg-gray-300"
                >
                  +
                </button>
              </div>
            </div>

            {/* Total */}
            <div className="text-lg font-semibold text-gray-800 mb-8">
              Total:{" "}
              <span className="text-blue-800 font-bold">
                ₦{(product.price * quantity).toLocaleString()}
              </span>
            </div>
          </div>

          {/* Order Button */}
          <button
            onClick={handleOrder}
            className="w-full bg-blue-800 text-white px-6 py-3 rounded-xl font-semibold text-lg shadow-md hover:bg-blue-700 transition-colors"
          >
            Order via WhatsApp
          </button>
        </div>
      </div>
    </div>