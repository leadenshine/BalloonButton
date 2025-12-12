import { motion } from 'framer-motion';
import { Target, Users, TrendingUp } from 'lucide-react';

const About = () => {
  const features = [
    {
      icon: <Target className="w-12 h-12 text-blue-500" />,
      title: "Our Mission",
      description: "To deliver exceptional value through innovative technology and strategic foresight."
    },
    {
      icon: <Users className="w-12 h-12 text-blue-500" />,
      title: "Expert Team",
      description: "Our diverse team of experts brings decades of experience across various industries."
    },
    {
      icon: <TrendingUp className="w-12 h-12 text-blue-500" />,
      title: "Sustainable Growth",
      description: "We focus on long-term success and sustainable scaling for our partners."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">About Us</h2>
          <div className="w-20 h-1 bg-blue-500 mx-auto"></div>
          <p className="mt-4 text-xl text-gray-600 max-w-2xl mx-auto">
            We are a forward-thinking consultancy firm dedicated to transforming businesses through digital innovation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.5 }}
              viewport={{ once: true }}
              className="p-8 bg-gray-50 rounded-lg text-center hover:shadow-lg transition-shadow border border-gray-100"
            >
              <div className="flex justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
