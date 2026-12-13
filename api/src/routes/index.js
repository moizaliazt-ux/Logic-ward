import { Router } from 'express';
import healthCheck from './health-check.js';
import contactRouter from './contact.js';
import newsletterRouter from './newsletter.js';

const createRoutes = () => {
    const router = Router();
    router.get('/health', healthCheck);
    router.get('/', healthCheck);
    router.use('/contact', contactRouter);
    router.use('/newsletter', newsletterRouter);

    return router;
};

export default createRoutes;