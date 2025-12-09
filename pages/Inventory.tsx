import React, { useState } from 'react';
import { 
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow, 
  Input, Button, Badge, Card, CardHeader, CardTitle, CardContent 
} from '../components/ui';
import { MOCK_INVENTORY } from '../constants';
import { Search, Filter, Plus, AlertCircle } from 'lucide-react';

const Inventory: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredProducts = MOCK_INVENTORY.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    product.sku.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white">Inventory</h1>
          <p className="text-slate-400">Manage rods, reels, and tackle stock.</p>
        </div>
        <Button className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700">
          <Plus size={16} /> Add Product
        </Button>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>Products</CardTitle>
            <div className="flex items-center gap-2">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                <Input
                  placeholder="Search SKU or Name..."
                  className="pl-9 w-[200px] sm:w-[300px]"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <Button variant="outline" size="icon">
                <Filter className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>SKU</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Stock</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredProducts.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-mono text-xs text-slate-400">{product.sku}</TableCell>
                  <TableCell className="font-medium text-slate-100">{product.name}</TableCell>
                  <TableCell>
                    <Badge variant="default" className="bg-slate-800 border border-slate-700">
                      {product.category}
                    </Badge>
                  </TableCell>
                  <TableCell>${product.price.toFixed(2)}</TableCell>
                  <TableCell>{product.stockLevel}</TableCell>
                  <TableCell>
                    <Badge variant={
                      product.status === 'In Stock' ? 'success' :
                      product.status === 'Low Stock' ? 'warning' : 'destructive'
                    }>
                      {product.status === 'Low Stock' && <AlertCircle className="w-3 h-3 mr-1" />}
                      {product.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredProducts.length === 0 && (
            <div className="text-center py-10 text-slate-500">
              No products found matching your search.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default Inventory;