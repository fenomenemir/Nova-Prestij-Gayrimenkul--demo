import { initializeApp, cert } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';
import fs from 'fs';

// This script expects a service-account.json file
// Since we don't have it in the preview environment easily, 
// this is a template for the user to run locally.

const seed = async () => {
  try {
    const serviceAccount = JSON.parse(fs.readFileSync('./service-account.json', 'utf8'));
    const data = JSON.parse(fs.readFileSync('./seed_data.json', 'utf8'));

    initializeApp({
      credential: cert(serviceAccount)
    });

    const db = getFirestore();

    console.log('Seeding listings...');
    for (const listing of data.listings) {
      await db.collection('listings').doc(listing.id).set({
        ...listing,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }

    console.log('Seeding agents...');
    for (const agent of data.agents) {
      await db.collection('agents').doc(agent.id).set(agent);
    }

    console.log('Seeding regions...');
    for (const region of data.regions) {
      await db.collection('regions').doc(region.id).set(region);
    }

    console.log('Successfully seeded database!');
  } catch (error) {
    console.error('Error seeding database:', error);
    console.log('Note: This script requires a service-account.json file to run.');
  }
};

seed();
