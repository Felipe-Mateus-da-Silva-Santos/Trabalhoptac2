import { useEffect, useState } from "react";
import { subscribe } from "@/lib/eventBus";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function ActivityPanel() {
  const [activities, setActivities] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribe((message) => {
      setActivities((prev) =>
        [{ id: `${Date.now()}-${Math.random()}`, message }, ...prev].slice(
          0,
          5,
        ),
      );
    });
    return unsubscribe;
  }, []);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Atividade recente</CardTitle>
      </CardHeader>
      <CardContent>
        {activities.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Nenhuma atividade ainda.
          </p>
        ) : (
          <ul className="space-y-1 text-sm">
            {activities.map(({ id, message }) => (
              <li key={id}>{message}</li>
            ))}
          </ul>
        )}
      </CardContent>
    </Card>
  );
}
