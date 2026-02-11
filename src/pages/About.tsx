

export default function About() {
  return (
    <div className="container mx-auto px-6 py-12">
      <div className="bg-white/10 backdrop-blur-md rounded-2xl p-8 md:p-12 shadow-xl max-w-4xl mx-auto border border-white/20">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-8 tracking-tight">About Us</h1>
        <div className="space-y-6 text-blue-50 text-lg leading-relaxed">
          <p>
            Welcome to <span className="font-semibold text-white">MediConnect</span>, your trusted platform for managing healthcare appointments with ease.
            Our mission is to simplify the process of booking doctor appointments,
            making quality healthcare accessible to everyone.
          </p>
          <p>
            We connect patients with a network of verified medical professionals,
            offering a seamless and secure experience for all your medical needs.
            From scheduling to managing your medical records, we are committed to providing
            a comprehensive and user-friendly service.
          </p>
          <p>
            Our team is dedicated to innovating and improving the healthcare experience,
            ensuring that you receive the best possible care with minimal hassle.
          </p>
        </div>
      </div>
    </div>
  );
}