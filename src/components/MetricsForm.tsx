import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus, Loader2, BarChart3 } from "lucide-react";
import { useMetrics } from "@/hooks/useMetrics";

const metricTypes = [
  { value: "growth", label: "Growth Rate (%)" },
  { value: "users", label: "Active Users" },
  { value: "revenue", label: "Revenue ($)" },
  { value: "conversion", label: "Conversion Rate (%)" },
  { value: "traffic", label: "Website Traffic" },
  { value: "engagement", label: "Engagement Rate (%)" },
  { value: "retention", label: "Customer Retention (%)" },
  { value: "churn", label: "Churn Rate (%)" },
];

interface MetricsFormProps {
  businessId: string;
  children?: React.ReactNode;
}

export const MetricsForm = ({ businessId, children }: MetricsFormProps) => {
  const { createMetric } = useMetrics(businessId);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    metric_type: "",
    value: "",
    period_start: "",
    period_end: "",
    notes: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.metric_type || !formData.value || !formData.period_start || !formData.period_end) {
      return;
    }

    setLoading(true);
    try {
      await createMetric({
        metric_type: formData.metric_type,
        value: parseFloat(formData.value),
        period_start: formData.period_start,
        period_end: formData.period_end,
        notes: formData.notes.trim() || undefined,
      });

      setFormData({ 
        metric_type: "", 
        value: "", 
        period_start: "", 
        period_end: "", 
        notes: "" 
      });
      setOpen(false);
    } catch (error) {
      // Error handled in hook
    } finally {
      setLoading(false);
    }
  };

  // Default to current month
  const currentDate = new Date();
  const currentMonth = currentDate.toISOString().slice(0, 7);
  const firstDayOfMonth = `${currentMonth}-01`;
  const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0)
    .toISOString().slice(0, 10);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {children || (
          <Button variant="outline" size="sm">
            <Plus className="w-4 h-4 mr-2" />
            Add Metric
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center space-x-2">
            <BarChart3 className="w-5 h-5" />
            <span>Add Business Metric</span>
          </DialogTitle>
          <DialogDescription>
            Track your business performance with key metrics.
          </DialogDescription>
        </DialogHeader>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="metric_type">Metric Type*</Label>
            <Select 
              value={formData.metric_type} 
              onValueChange={(value) => setFormData(prev => ({ ...prev, metric_type: value }))}
              required
            >
              <SelectTrigger>
                <SelectValue placeholder="Select metric type" />
              </SelectTrigger>
              <SelectContent>
                {metricTypes.map((type) => (
                  <SelectItem key={type.value} value={type.value}>
                    {type.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="value">Value*</Label>
            <Input
              id="value"
              type="number"
              step="0.01"
              value={formData.value}
              onChange={(e) => setFormData(prev => ({ ...prev, value: e.target.value }))}
              placeholder="Enter metric value"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="period_start">Period Start*</Label>
              <Input
                id="period_start"
                type="date"
                value={formData.period_start || firstDayOfMonth}
                onChange={(e) => setFormData(prev => ({ ...prev, period_start: e.target.value }))}
                required
              />
            </div>
            <div>
              <Label htmlFor="period_end">Period End*</Label>
              <Input
                id="period_end"
                type="date"
                value={formData.period_end || lastDayOfMonth}
                onChange={(e) => setFormData(prev => ({ ...prev, period_end: e.target.value }))}
                required
              />
            </div>
          </div>

          <div>
            <Label htmlFor="notes">Notes</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              placeholder="Optional notes about this metric"
              rows={2}
            />
          </div>

          <div className="flex justify-end space-x-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={loading || !formData.metric_type || !formData.value}>
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add Metric"
              )}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
};