import { Sun, Heart, Users, BookOpen, MapPin, Phone, Mail, Instagram, Facebook, ArrowRight } from "lucide-react";

export const NAVIGATION = [
  { name: "Home", href: "#hero" },
  { name: "Our Philosophy", href: "#philosophy" },
  { name: "Programs", href: "#programs" },
  { name: "Community", href: "#community" },
  { name: "Contact", href: "#contact" },
];

export const PILLARS = [
  {
    title: "Project-Based Learning",
    description: "Children explore real-world problems through hands-on activities, fostering curiosity and critical thinking.",
    icon: <Sun className="w-8 h-8 text-sunflower-500" />,
    color: "bg-sunflower-100",
  },
  {
    title: "Nurturing Environment",
    description: "Every child is seen, heard, and valued. We provide a safe space for emotional and social growth.",
    icon: <Heart className="w-8 h-8 text-rose-500" />,
    color: "bg-rose-50",
  },
  {
    title: "Community Roots",
    description: "We believe it takes a village. We actively involve families and local partners in our learning journey.",
    icon: <Users className="w-8 h-8 text-leaf-500" />,
    color: "bg-leaf-100",
  },
  {
    title: "Creative Expression",
    description: "From arts to music, children are encouraged to find their unique voice and express themselves boldly.",
    icon: <BookOpen className="w-8 h-8 text-blue-500" />,
    color: "bg-blue-50",
  },
];

export const PROGRAMS = [
  {
    age: "0-2 Years",
    title: "Seedlings Infancy",
    description: "A gentle introduction to the world with sensory play and personalized care routines.",
    image: "https://picsum.photos/seed/babypalace/800/600",
  },
  {
    age: "2-3 Years",
    title: "Sprouts Toddlerhood",
    description: "Exploration and independence take center stage as toddlers build social and motor skills.",
    image: "https://picsum.photos/seed/toddlerhub/800/600",
  },
  {
    age: "3-5 Years",
    title: "Sunflowers Preschool",
    description: "Preparing for the big world with foundational literacy, numeracy, and cooperative projects.",
    image: "https://picsum.photos/seed/preschooljoy/800/600",
  },
];

export const TESTIMONIALS = [
  {
    text: "SunflowerKids has been a second home for my daughter. The teachers are so caring and the learning is genuinely interactive.",
    author: "Sarah Jenkins",
    role: "Preschool Parent",
  },
  {
    text: "The community engagement here is unmatched. We feel like we're part of a big, supportive family.",
    author: "David Chen",
    role: "Toddler Parent",
  },
];
