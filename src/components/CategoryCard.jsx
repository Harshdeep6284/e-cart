import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { fadeIn } from '../utils/motion'

const CategoryCard = ({ category, index }) => {
  const navigate = useNavigate()

  return (
    <motion.div
      variants={fadeIn('up', 0.1 * index)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      onClick={() => navigate('/shop')}
      className="relative rounded-lg overflow-hidden cursor-pointer group h-64 shadow-md hover:shadow-xl transition-shadow duration-300"
    >
      <img
        src={category.image}
        alt={category.name}
        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end">
        <div className="p-6 w-full">
          <h3 className="text-white text-2xl font-bold mb-2 font-heading">{category.name}</h3>
          <p className="text-white/90 text-sm mb-3">{category.description}</p>
          <button className="px-4 py-2 bg-white text-gray-900 rounded-lg font-medium hover:bg-gray-100 transition-colors duration-200">
            Shop Now
          </button>
        </div>
      </div>
    </motion.div>
  )
}

export default CategoryCard