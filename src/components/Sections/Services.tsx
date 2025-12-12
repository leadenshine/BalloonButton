import { motion } from 'framer-motion';
import { Server, Shield, Globe, Cpu, BarChart, Smartphone } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Server className="w-8 h-8" />,
      title: "Cloud Infrastructure",
      description: "Scalable and secure cloud solutions tailored to your business needs."
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Cyber Security",
      description: "Comprehensive protection for your digital assets and data privacy."
    },
    {
      icon: <Globe className="w-8 h-8" />,
      title: "Digital Transformation",
      description: "Modernize your legacy systems and embrace the digital future."
    },
    {
      icon: <Cpu className="w-8 h-8" />,
      title: "AI & Automation",
      description: "Leverage machine learning to automate processes and gain insights."
    },
    {
      icon: <BarChart className="w-8 h-8" />,
      title: "Data Analytics",
      description: "Turn data into actionable intelligence with advanced analytics."
    },
    {
      icon: <Smartphone className="w-8 h-8" />,
      title: "Mobile Development",
      description: "Native and cross-platform mobile applications for iOS and Android."
    }
  ];

  return (
    <section id="services" className="py-20 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          <p className="mt-4 text-xl text-gray-400 max-w-2xl mx-auto">
            Comprehensive solutions designed to drive efficiency and innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-gray-800 p-8 rounded-xl border border-gray-700 hover:border-blue-500 transition-colors group"
            >
              <div className="w-14 h-14 bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-500 mb-6 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-gray-400">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
