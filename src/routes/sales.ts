import { Router } from 'express';
import { createSaleWithRetry } from '../services/saleService';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const saleData = req.body;
    
    // Basic validation
    if (!saleData.locationId || !saleData.items || !Array.isArray(saleData.items)) {
       return res.status(400).json({ error: "Invalid request payload" });
    }

    const sale = await createSaleWithRetry(saleData);
    
    res.status(201).json({ message: "Sale processed successfully", sale });
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});

export default router;
