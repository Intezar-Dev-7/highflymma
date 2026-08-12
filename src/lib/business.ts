/**
 * HIGHFLY MMA & GYM Business Information & Configurations
 * This central configuration file houses all business metadata, coordinates, contact info,
 * and media assets. Update these values to instantly modify them across the entire application.
 */

import heroBgImage from "../assets/images/highfly_hero_bg_1786443289149.jpg";
import kickboxingImage from "../assets/images/kickboxing_training_1786443305904.jpg";
import grapplingImage from "../assets/images/mma_grappling_1786443320185.jpg";
import groupClassImage from "../assets/images/mma_group_class_1786443335903.jpg";

export interface BusinessDayHours {
  day: string;
  morning: string;
  evening: string;
  closed: boolean;
}

export interface TrainingProgram {
  id: string;
  title: string;
  tagline: string;
  description: string;
  features: string[];
  image: string;
  focus: string[];
}

export interface Coach {
  name: string;
  role: string;
  bio: string;
  specialties: string[];
  image: string;
}

export interface BusinessConfig {
  name: string;
  tagline: string;
  description: string;
  contact: {
    phone: string;
    phoneHref: string;
    whatsapp: string;
    whatsappText: string;
    whatsappDisplay: string;
    email: string;
    address: string;
    addressNotes: string;
    googleMapsUrl: string;
    instagramUrl: string;
  };
  rating: {
    score: string;
    stars: number;
    count: number;
    source: string;
    sentiments: string[];
  };
  hours: BusinessDayHours[];
  programs: TrainingProgram[];
  coaches: Coach[];
  images: {
    heroBg: string;
    kickboxing: string;
    grappling: string;
    groupClass: string;
    instagramFeed: string[];
  };
}

export const BUSINESS_CONFIG: BusinessConfig = {
  name: "HIGHFLY MMA & GYM",
  tagline: "FORGED IN FIGHT. DRIVEN BY DISCIPLINE.",
  description: "Goa's premier professional MMA and Kickboxing arena. Train in Mixed Martial Arts, Muay Thai, Grappling, and Elite Conditioning near Mapusa.",
  contact: {
    phone: "097647 42219",
    phoneHref: "tel:+919764742219",
    whatsapp: "https://wa.me/919764742219",
    whatsappText: "Chat with HIGHFLY",
    whatsappDisplay: "919764742219",
    email: "info@highflymma.com",
    address: "Near Alankar Theatre, Near Cine Alankar, Mapusa, Goa 403507",
    addressNotes: "Angod, Mapusa, North Goa - Located prime near Cine Alankar",
    // Configurable Google Maps Link
    googleMapsUrl: "https://maps.google.com/?q=HIGHFLY+MMA+CLUB+AND+FITNESS+CENTRE+Mapusa+Goa",
    // Configurable Instagram Link
    instagramUrl: "https://www.instagram.com/highfly_mma_goa/", // Placeholder link that user can configure
  },
  rating: {
    score: "5.0",
    stars: 5,
    count: 125,
    source: "Google Reviews",
    sentiments: [
      "Professional coaches & world-class athletic mentors",
      "Highly motivating, disciplined, and supportive fight community",
      "Extremely well-equipped facility with clean mats & heavy bags",
      "Elite level training classes tailored for both beginners and pro fighters",
      "Dynamic and high-energy combat fitness workouts"
    ]
  },
  hours: [
    { day: "Monday", morning: "6:30 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Tuesday", morning: "6:00 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Wednesday", morning: "6:30 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Thursday", morning: "6:30 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Friday", morning: "6:30 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Saturday", morning: "6:30 AM – 10:00 AM", evening: "4:00 PM – 9:00 PM", closed: false },
    { day: "Sunday", morning: "Closed", evening: "Closed", closed: true },
  ],
  images: {
    // Generated high-quality photorealistic assets
    heroBg: heroBgImage,
    kickboxing: kickboxingImage,
    grappling: grapplingImage,
    groupClass: groupClassImage,
    // Configurable Instagram mock feed grid images (highly-styled placeholders or real high-quality CDN unsplash combat training photos)
    instagramFeed: [
      "https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?auto=format&fit=crop&q=80&w=600", // Muay Thai kicking
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600", // Heavy bags
      "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=600", // Fitness conditioning
      "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&q=80&w=600", // Training wrap hands
      "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=600&q=2", // Mats
      "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=600", // Fighter stance
    ]
  },
  programs: [
    {
      id: "mma",
      title: "MIXED MARTIAL ARTS (MMA) TRAINING",
      tagline: "The Ultimate Combat Integration",
      description: "Combine striking, wrestling, and submission grappling. Learn to transition seamlessly between stand-up fighting, clinch work, and ground combat under professional coaching.",
      features: ["Cage Control & Wall Work", "Takedown Offense & Defense", "Ground and Pound Mechanics", "Fight Strategy & Sparring"],
      image: grapplingImage,
      focus: ["Combat", "MMA", "Grappling"]
    },
    {
      id: "kickboxing",
      title: "KICKBOXING",
      tagline: "Striking Precision & Explosive Power",
      description: "Master the art of high-impact stand-up combat. Develop explosive punches, devastating kicks, clinical knee-strikes, and rapid footwork under expert supervision.",
      features: ["Dynamic Padwork & Combos", "Heavy Bag Power Drills", "Footwork & Reflex Training", "Technical Light Sparring"],
      image: kickboxingImage,
      focus: ["Combat", "Striking", "Cardio"]
    },
    {
      id: "strength-conditioning",
      title: "STRENGTH AND CONDITIONING",
      tagline: "Forge Elite Athletic Stamina",
      description: "Build high-intensity aerobic capacity, explosive physical power, and structural durability. Train with battle ropes, kettlebells, and high-octane interval sessions.",
      features: ["Fighter-Inspired HIIT Circuits", "Kettlebell & Medicine Ball Work", "Explosive Plyometrics", "Endurance & Recovery Protocols"],
      image: groupClassImage,
      focus: ["Fitness", "Strength", "Conditioning"]
    },
    {
      id: "weight-training",
      title: "WEIGHT TRAINING",
      tagline: "Build Raw Power & Muscle",
      description: "Master the fundamentals of lifting and resistance exercises. Build a solid structural foundation, improve joint stability, and increase muscle mass safely.",
      features: ["Free-Weight Fundamentals", "Olympic Barbell Lift Basics", "Structural Hypertrophy", "Progressive Load Protocols"],
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?auto=format&fit=crop&q=80&w=800",
      focus: ["Fitness", "Strength", "Weights"]
    },
    {
      id: "cardio-fitness",
      title: "CARDIO FITNESS",
      tagline: "Uncapped Cardiovascular Engine",
      description: "High-energy combat conditioning designed to burn fat, maximize lung capacity, and improve cardiovascular health without getting hit.",
      features: ["Aerobic Conditioning Station", "Heavy Bag Endurance Runs", "Agility Ladder & Footwork Drills", "High-Intensity Boxing Circuits"],
      image: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?auto=format&fit=crop&q=80&w=800",
      focus: ["Fitness", "Cardio", "Stamina"]
    },
    {
      id: "personal-training",
      title: "PERSONAL TRAINING",
      tagline: "1-on-1 Customized Mastery",
      description: "Work directly with our elite coaches to accelerate your progress. Ideal for technical martial arts mastery, personalized rehabilitation, or rapid weight management goals.",
      features: ["Customized Training Blueprints", "Private Technical Padwork Sessions", "Body Composition Metrics Tracking", "Dedicated Nutritional Guidance"],
      image: "https://images.unsplash.com/photo-1595078475328-1ab05d0a6a0e?auto=format&fit=crop&q=80&w=800",
      focus: ["Personal", "Coaching", "Custom"]
    },
    {
      id: "group-workout-classes",
      title: "GROUP WORKOUT CLASSES",
      tagline: "High-Octane Community Power",
      description: "Feed off the energy of the pack. High-intensity class workouts tailored for all fitness and martial arts levels, ensuring everyone gets stronger together.",
      features: ["High-Energy Group Workouts", "Partner Boxing Drill Labs", "Weekly Fight Conditioning Challenges", "Unified Team Motivation"],
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800",
      focus: ["Classes", "Group", "Community"]
    }
  ],
  coaches: [
    {
      name: "COACH SHIVAM",
      role: "Head MMA & Grappling Coach",
      bio: "Dedicated fighter and master tactician specializing in Brazilian Jiu-Jitsu and submission wrestling. Known for high-energy training and comprehensive ground strategy.",
      specialties: ["No-Gi Grappling", "Wrestling Takedowns", "Cage Positioning"],
      image: "https://images.unsplash.com/photo-1568602471122-7832951cc4c5?auto=format&fit=crop&q=80&w=400"
    },
    {
      name: "COACH AJAY",
      role: "Kickboxing & Muay Thai Specialist",
      bio: "Explosive stand-up striker with years of ring experience. Focuses on clinical padwork, technical pad combinations, and developing heavy kicking power.",
      specialties: ["Muay Thai Clinch", "Dutch Kickboxing Drills", "Footwork Speed"],
      image: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400"
    }
  ]
};
