
require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Doctor = require('./models/Doctor');

const demoDoctors = [
  {
    name: 'Dr. Sarah Amelia',
    email: 'doctor@mediconnect.test',
    phone: '081234567801',
    specialization: 'General Practitioner',
    experience: 8,
    fees: 150000,
    timings: '09:00 - 17:00',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    rating: 4.9,
    qualifications: 'MD, General Medicine',
    bio: 'Patient-focused general practitioner providing primary healthcare.'
  },
  {
    name: 'Dr. Andi Pratama',
    email: 'andi.pratama@mediconnect.test',
    phone: '081234567802',
    specialization: 'Dentist',
    experience: 7,
    fees: 200000,
    timings: '09:00 - 15:00',
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Saturday'],
    rating: 4.8,
    qualifications: 'DDS, Dentistry',
    bio: 'Provides dental examinations and oral healthcare.'
  },
  {
    name: 'Dr. Maya Putri',
    email: 'maya.putri@mediconnect.test',
    phone: '081234567803',
    specialization: 'Pediatrician',
    experience: 10,
    fees: 250000,
    timings: '08:00 - 14:00',
    availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
    rating: 4.9,
    qualifications: 'Sp.A, Pediatrics',
    bio: 'Provides child health consultations and growth monitoring.'
  },
  {
    name: 'Dr. Rina Safitri',
    email: 'rina.safitri@mediconnect.test',
    phone: '081234567804',
    specialization: 'Dermatologist',
    experience: 6,
    fees: 275000,
    timings: '10:00 - 16:00',
    availableDays: ['Tuesday', 'Wednesday', 'Thursday', 'Saturday'],
    rating: 4.7,
    qualifications: 'Sp.D.V.E, Dermatology',
    bio: 'Provides skin, hair and nail health consultations.'
  },
  {
    name: 'Dr. Budi Santoso',
    email: 'budi.santoso@mediconnect.test',
    phone: '081234567805',
    specialization: 'Cardiologist',
    experience: 12,
    fees: 350000,
    timings: '09:00 - 13:00',
    availableDays: ['Monday', 'Tuesday', 'Thursday'],
    rating: 4.9,
    qualifications: 'Sp.JP, Cardiology',
    bio: 'Provides heart health consultations.'
  },
  {
    name: 'Dr. Nadia Permata',
    email: 'nadia.permata@mediconnect.test',
    phone: '081234567806',
    specialization: 'Obstetrician & Gynecologist',
    experience: 9,
    fees: 300000,
    timings: '09:00 - 15:00',
    availableDays: ['Monday', 'Wednesday', 'Thursday', 'Friday'],
    rating: 4.8,
    qualifications: 'Sp.OG, Obstetrics and Gynecology',
    bio: 'Provides women health and pregnancy consultations.'
  },
  {
    name: 'Dr. Fajar Wibowo',
    email: 'fajar.wibowo@mediconnect.test',
    phone: '081234567807',
    specialization: 'Ophthalmologist',
    experience: 11,
    fees: 275000,
    timings: '08:30 - 14:30',
    availableDays: ['Monday', 'Tuesday', 'Wednesday', 'Friday'],
    rating: 4.8,
    qualifications: 'Sp.M, Ophthalmology',
    bio: 'Provides eye health examinations and consultations.'
  },
  {
    name: 'Dr. Kevin Wijaya',
    email: 'kevin.wijaya@mediconnect.test',
    phone: '081234567808',
    specialization: 'Neurologist',
    experience: 8,
    fees: 325000,
    timings: '10:00 - 16:00',
    availableDays: ['Tuesday', 'Wednesday', 'Friday'],
    rating: 4.7,
    qualifications: 'Sp.N, Neurology',
    bio: 'Provides neurological health consultations.'
  },
  {
    name: 'Dr. Lestari Handayani',
    email: 'lestari.handayani@mediconnect.test',
    phone: '081234567809',
    specialization: 'Psychiatrist',
    experience: 9,
    fees: 300000,
    timings: '09:00 - 15:00',
    availableDays: ['Monday', 'Tuesday', 'Thursday', 'Saturday'],
    rating: 4.8,
    qualifications: 'Sp.KJ, Psychiatry',
    bio: 'Provides mental health consultations.'
  },
  {
    name: 'Dr. Arif Nugroho',
    email: 'arif.nugroho@mediconnect.test',
    phone: '081234567810',
    specialization: 'Orthopedic Surgeon',
    experience: 13,
    fees: 350000,
    timings: '08:00 - 13:00',
    availableDays: ['Monday', 'Wednesday', 'Thursday'],
    rating: 4.9,
    qualifications: 'Sp.OT, Orthopedics',
    bio: 'Provides bone, joint and musculoskeletal consultations.'
  }
];

async function seedDatabase() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing in .env');
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB connected successfully!');

    // Create admin if it does not exist
    const adminExists = await User.findOne({
      email: 'admin@mediconnect.test'
    });

    if (!adminExists) {
      await User.create({
        name: 'MediConnect Admin',
        email: 'admin@mediconnect.test',
        password: await bcrypt.hash('Admin123!', 12),
        phone: '081234567890',
        role: 'admin'
      });
    }

    // Create patient if it does not exist
    const patientExists = await User.findOne({
      email: 'patient@mediconnect.test'
    });

    if (!patientExists) {
      await User.create({
        name: 'Alya Patient',
        email: 'patient@mediconnect.test',
        password: await bcrypt.hash('Patient123!', 12),
        phone: '081234567891',
        role: 'patient'
      });
    }

    let added = 0;
    let updated = 0;

    for (const doctorData of demoDoctors) {
      let user = await User.findOne({
        email: doctorData.email
      });

      // Create doctor login account
      if (!user) {
        user = await User.create({
          name: doctorData.name,
          email: doctorData.email,
          password: await bcrypt.hash('Doctor123!', 12),
          phone: doctorData.phone,
          role: 'doctor'
        });
      } else {
        user.name = doctorData.name;
        user.phone = doctorData.phone;
        user.role = 'doctor';
        await user.save();
      }

      // Create or update doctor profile
      const existingDoctor = await Doctor.findOne({
        user: user._id
      });

      const doctorProfile = {
        user: user._id,
        fullName: doctorData.name,
        email: doctorData.email,
        phone: doctorData.phone,
        address: 'MediConnect Medical Center',
        specialization: doctorData.specialization,
        experience: doctorData.experience,
        fees: doctorData.fees,
        timings: doctorData.timings,
        availableDays: doctorData.availableDays,
        rating: doctorData.rating,
        qualifications: doctorData.qualifications,
        bio: doctorData.bio,
        status: 'approved'
      };

      await Doctor.findOneAndUpdate(
        { user: user._id },
        { $set: doctorProfile },
        {
          upsert: true,
          new: true,
          runValidators: true,
          setDefaultsOnInsert: true
        }
      );

      if (existingDoctor) {
        updated++;
        console.log('Updated:', doctorData.name);
      } else {
        added++;
        console.log('Added:', doctorData.name);
      }
    }

    console.log('\n================================');
    console.log('MEDICONNECT SEED COMPLETED!');
    console.log('================================');
    console.log('New doctors:', added);
    console.log('Updated doctors:', updated);
    console.log('Total demo doctors:', demoDoctors.length);

    console.log('\nADMIN LOGIN');
    console.log('Email: admin@mediconnect.test');
    console.log('Password: Admin123!');

    console.log('\nPATIENT LOGIN');
    console.log('Email: patient@mediconnect.test');
    console.log('Password: Patient123!');

    console.log('\nDOCTOR LOGIN');
    console.log('Password: Doctor123!');

    for (const doctor of demoDoctors) {
      console.log(doctor.name + ' - ' + doctor.email);
    }

  } catch (error) {
    console.error('\nSEED ERROR:', error);

    process.exitCode = 1;

  } finally {
    await mongoose.disconnect();
    console.log('\nMongoDB connection closed.');
  }
}

seedDatabase();
