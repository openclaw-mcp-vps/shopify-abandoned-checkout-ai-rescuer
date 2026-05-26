export default function Page() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9] font-sans">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold tracking-wide uppercase">
          Shopify &times; AI Recovery
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Sales to<br />
          <span className="text-[#58a6ff]">Abandoned Checkouts</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          Our AI analyzes why shoppers leave, then sends hyper-personalized recovery emails with the right incentive — automatically. Shopify store owners earning $10k+/mo recover an average of 18% of lost revenue.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-4 rounded-lg text-lg transition-colors"
        >
          Start Recovering Revenue — $19/mo
        </a>
        <p className="mt-4 text-sm text-[#6e7681]">No credit card required for 7-day trial. Cancel anytime.</p>
        <div className="mt-12 grid grid-cols-3 gap-6 text-center">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">18%</div>
            <div className="text-sm text-[#8b949e] mt-1">Avg. revenue recovered</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">&lt;5min</div>
            <div className="text-sm text-[#8b949e] mt-1">Setup time</div>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
            <div className="text-3xl font-bold text-[#58a6ff]">AI</div>
            <div className="text-sm text-[#8b949e] mt-1">Personalized emails</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <div className="text-sm font-semibold text-[#58a6ff] uppercase tracking-widest mb-2">Pro Plan</div>
          <div className="text-5xl font-bold text-white mb-1">$19<span className="text-xl font-normal text-[#8b949e]">/mo</span></div>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to recover lost revenue</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Shopify webhook integration",
              "AI abandonment analysis (GPT-4)",
              "Personalized recovery emails",
              "Smart discount & incentive engine",
              "Recovery rate dashboard",
              "Unlimited abandoned checkouts",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">&#10003;</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors"
          >
            Get Started — $19/mo
          </a>
          <p className="mt-3 text-xs text-[#6e7681]">7-day free trial. No credit card needed.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does the AI know why a customer abandoned?</h3>
            <p className="text-[#8b949e] text-sm">We analyze cart contents, browsing behavior, time-on-page, and historical patterns from your store. GPT-4 synthesizes these signals to infer the most likely abandonment reason — price, shipping cost, trust, or distraction — and crafts a targeted email accordingly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How long does setup take?</h3>
            <p className="text-[#8b949e] text-sm">Under 5 minutes. Connect your Shopify store via OAuth, configure your email sender, and we handle the rest. Webhooks are registered automatically and recovery emails start sending within the hour.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Does this comply with email marketing laws?</h3>
            <p className="text-[#8b949e] text-sm">Yes. We only email customers who provided their email during checkout (transactional context) and include unsubscribe links in every message. We follow CAN-SPAM and GDPR best practices out of the box.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-8 text-xs text-[#6e7681]">
        &copy; {new Date().getFullYear()} AI Checkout Rescuer. All rights reserved.
      </footer>
    </main>
  );
}
