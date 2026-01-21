# Custom Pokemon Card Creator

A simple Next.js website that allows customers to create customized Pokemon cards for any occasion.

## Features

- Real-time card preview as users type
- Image upload functionality
- Customizable fields for occasions, dates, messages, and more
- Clean, responsive design
- Easy to deploy to AWS or other cloud providers

## Getting Started

### Prerequisites

- Node.js 18+ installed on your machine
- npm or yarn package manager

### Installation

1. Install dependencies:

```bash
npm install
```

### Running Locally

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the application (or the port shown in the terminal if 3000 is in use).

### Building for Production

To create a production build:

```bash
npm run build
npm start
```

## Project Structure

```
Card/
├── app/
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout component
│   └── page.tsx            # Main page with form and preview
├── components/
│   ├── CardForm.tsx        # Form component for user input
│   └── CardPreview.tsx     # Live preview component
├── public/                 # Static files (add your templates here)
├── package.json
└── README.md
```

## Customization

### Adding Your Pokemon Card Templates

1. Place your template images in the `public/templates/` folder
2. Update the CardPreview component to use your actual template designs
3. You can add a template selector in the form to let users choose different templates

### Handling Order Submissions

The "Submit Order" button currently shows an alert. You can integrate it with:
- Email service (like SendGrid, AWS SES)
- Form submission service (like Formspree)
- Your own backend API
- Payment processor (like Stripe)

## Docker Deployment

### Using Docker (Recommended for Cloud Providers)

#### Prerequisites
- Docker installed on your machine
- Docker Compose (optional, but recommended)

#### Build and Run with Docker Compose

The easiest way to run the application with Docker:

```bash
# Build and start the container
docker-compose up -d

# View logs
docker-compose logs -f

# Stop the container
docker-compose down
```

The application will be available at [http://localhost:3000](http://localhost:3000)

#### Build and Run with Docker Commands

Alternatively, you can use Docker commands directly:

```bash
# Build the image
docker build -t milestone-makers .

# Run the container
docker run -p 3000:3000 milestone-makers

# Run in detached mode
docker run -d -p 3000:3000 --name milestone-makers-app milestone-makers
```

#### Push to Docker Hub (for deployment)

```bash
# Tag your image
docker tag milestone-makers yourusername/milestone-makers:latest

# Login to Docker Hub
docker login

# Push to Docker Hub
docker push yourusername/milestone-makers:latest
```

### Deploying to Cloud Providers

#### Deploying to AWS (with Docker)

**Option 1: AWS ECS (Elastic Container Service)**
1. Push your Docker image to Amazon ECR or Docker Hub
2. Create an ECS cluster
3. Create a task definition using your Docker image
4. Create a service and deploy

**Option 2: AWS EC2**
1. Launch an EC2 instance
2. Install Docker on the instance
3. Pull and run your Docker image

#### Deploying to Hetzner (with Docker)

1. Create a Hetzner Cloud server
2. SSH into your server
3. Install Docker:
   ```bash
   curl -fsSL https://get.docker.com -o get-docker.sh
   sh get-docker.sh
   ```
4. Clone your repository or pull your Docker image
5. Run the container:
   ```bash
   docker run -d -p 3000:3000 --restart unless-stopped milestone-makers
   ```
6. (Optional) Set up Nginx as reverse proxy for SSL/domain

#### Deploying to Vercel (No Docker needed)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel will automatically detect Next.js and deploy

## Next Steps

- Add template selection functionality
- Integrate payment processing
- Add email notifications for orders
- Set up a database to store orders
- Add user authentication (optional)
- Implement downloadable card exports

## Tech Stack

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS

## License

This project is for personal use.
