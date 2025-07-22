import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

type PricingCardProps = {
  tier: {
    name: string;
    price: string;
    description: string;
    features: string[];
    isCurrent?: boolean;
    isPopular?: boolean;
  };
};

export function PricingCard({ tier }: PricingCardProps) {
  return (
    <Card className={cn("flex flex-col", tier.isPopular ? "border-primary shadow-lg" : "")}>
      {tier.isPopular && (
        <div className="py-1 px-4 bg-primary text-primary-foreground text-sm font-semibold text-center rounded-t-lg">
          Most Popular
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline">{tier.name}</CardTitle>
        <div className="flex items-baseline gap-2">
            <span className="text-4xl font-bold tracking-tight">₹{tier.price}</span>
            <span className="text-muted-foreground">/ month</span>
        </div>
        <CardDescription>{tier.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-1">
        <ul className="space-y-3">
          {tier.features.map((feature, index) => (
            <li key={index} className="flex items-start">
              <Check className="h-5 w-5 text-green-500 mr-2 shrink-0" />
              <span className="text-sm text-muted-foreground">{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button className="w-full" disabled={tier.isCurrent}>
          {tier.isCurrent ? "Current Plan" : "Upgrade"}
        </Button>
      </CardFooter>
    </Card>
  );
}
