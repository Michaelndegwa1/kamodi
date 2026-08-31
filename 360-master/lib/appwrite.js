import { Account, Client, ID, Databases } from 'react-native-appwrite';

// Appwrite Configuration
export const config = {
    endpoint: 'https://cloud.appwrite.io/v1',
    projectId: '6786a85900386840650b',
    databaseId: '6786dabe0018609578c1',
    userCollectionId: '6786db580014e902f720',
};

const client = new Client();

client
  .setEndpoint(config.endpoint) // Appwrite endpoint
  .setProject(config.projectId); // Appwrite project ID

const account = new Account(client);
const databases = new Databases(client);

// Function to create a user and save details in the database
export const createUser = async (email, password, username) => {
  try {
    // Create a new user in Appwrite
    const newAccount = await account.create(ID.unique(), email, password, username);

    // Save user details to the database
    const newUser = await databases.createDocument(
      config.databaseId,
      config.userCollectionId,
      ID.unique(), // Generate a unique document ID
      {
        accountId: newAccount.$id,
        email,
        username,
      }
    );

    console.log('User created successfully:', newAccount, newUser);
    return { newAccount, newUser };
  } catch (error) {
    console.error('Error creating user:', error);
    throw error;
  }
};

// Function to sign in a user
export const signInUser = async (email, password) => {
  try {
    const session = await account.createSession(email, password);
    console.log('User signed in successfully:', session);
    return session;
  } catch (error) {
    console.error('Error signing in user:', error);
    throw error;
  }
};

export default client;
