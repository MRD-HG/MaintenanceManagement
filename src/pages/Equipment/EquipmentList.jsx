import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DataTable } from '@/components/common/DataTable';
import { Plus, Edit, Trash2, Eye, Calendar } from 'lucide-react';
import { apiService } from '@/lib/api';

export const EquipmentList = () => {
  const [equipment, setEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEquipment();
  }, []);

  const fetchEquipment = async (page = 1, search = '') => {
    try {
      setLoading(true);
      const params = { page, per_page: 10 };
      if (search) params.search = search;
      
      const response = await apiService.getEquipment(params);
      setEquipment(response.equipment);
      setPagination({
        current_page: response.current_page,
        pages: response.pages,
        total: response.total,
        per_page: response.per_page
      });
    } catch (error) {
      console.error('Failed to fetch equipment:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (search) => {
    setSearchTerm(search);
    fetchEquipment(1, search);
  };

  const handlePageChange = (page) => {
    fetchEquipment(page, searchTerm);
  };

  const getStatusBadgeVariant = (status) => {
    switch (status) {
      case 'active': return 'default';
      case 'inactive': return 'secondary';
      case 'maintenance': return 'destructive';
      case 'retired': return 'outline';
      default: return 'default';
    }
  };

  const getCriticalityBadgeVariant = (criticality) => {
    switch (criticality) {
      case 'low': return 'secondary';
      case 'medium': return 'default';
      case 'high': return 'destructive';
      case 'critical': return 'destructive';
      default: return 'default';
    }
  };

  const columns = [
    {
      key: 'reference',
      title: 'Reference',
      sortable: true,
    },
    {
      key: 'name',
      title: 'Equipment Name',
      sortable: true,
    },
    {
      key: 'category',
      title: 'Category',
      render: (value) => value?.name || '-',
    },
    {
      key: 'brand',
      title: 'Brand',
      sortable: true,
    },
    {
      key: 'purchase_date',
      title: 'Purchase Date',
      type: 'date',
    },
    {
      key: 'purchase_price',
      title: 'Purchase Price',
      type: 'currency',
    },
    {
      key: 'maintenance_cost',
      title: 'Maintenance Cost',
      type: 'currency',
    },
    {
      key: 'in_service_date',
      title: 'In Service Date',
      type: 'date',
    },
    {
      key: 'status',
      title: 'Status',
      type: 'badge',
      badgeVariant: getStatusBadgeVariant,
    },
    {
      key: 'criticality',
      title: 'Criticality',
      type: 'badge',
      badgeVariant: getCriticalityBadgeVariant,
    },
  ];

  const actions = [
    {
      label: 'View Details',
      icon: Eye,
      onClick: (row) => console.log('View details:', row),
    },
    {
      label: 'Edit',
      icon: Edit,
      onClick: (row) => console.log('Edit:', row),
    },
    {
      label: 'Planning',
      icon: Calendar,
      onClick: (row) => console.log('Planning:', row),
    },
    {
      label: 'Delete',
      icon: Trash2,
      onClick: (row) => console.log('Delete:', row),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Equipment</h1>
          <p className="text-muted-foreground">
            Manage your equipment inventory and assets
          </p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Equipment
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Total Equipment
              </div>
            </div>
            <div className="text-2xl font-bold">
              {pagination?.total || 0}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Active
              </div>
            </div>
            <div className="text-2xl font-bold text-green-600">
              {equipment.filter(e => e.status === 'active').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                In Maintenance
              </div>
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {equipment.filter(e => e.status === 'maintenance').length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <div className="text-sm font-medium text-muted-foreground">
                Critical
              </div>
            </div>
            <div className="text-2xl font-bold text-red-600">
              {equipment.filter(e => e.criticality === 'critical').length}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Equipment Table */}
      <Card>
        <CardHeader>
          <CardTitle>Equipment List</CardTitle>
          <CardDescription>
            A list of all equipment in your system
          </CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable
            data={equipment}
            columns={columns}
            loading={loading}
            pagination={pagination}
            onPageChange={handlePageChange}
            onSearch={handleSearch}
            actions={actions}
            searchPlaceholder="Search equipment..."
          />
        </CardContent>
      </Card>
    </div>
  );
};

