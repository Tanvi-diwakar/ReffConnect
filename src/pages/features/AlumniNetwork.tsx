import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, ArrowLeft, MessageCircle, Building } from "lucide-react";
import { Link } from "react-router-dom";

const AlumniNetworkPage = () => {
  const alumni = [
    { id: 1, name: "Alex Chen", company: "Google", role: "Senior SDE", year: "2018", skills: ["React", "Node.js"] },
    { id: 2, name: "Sarah Wilson", company: "Microsoft", role: "PM", year: "2019", skills: ["Product", "Strategy"] },
    { id: 3, name: "Mike Rodriguez", company: "Amazon", role: "Data Scientist", year: "2020", skills: ["Python", "ML"] }
  ];

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <Link to="/dashboard" className="inline-flex items-center text-primary hover:text-primary/80 mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Link>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-primary to-success bg-clip-text text-transparent">
            Alumni Network
          </h1>
          <p className="text-muted-foreground mt-2">
            Connect with industry professionals and alumni
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {alumni.map((person) => (
            <Card key={person.id} className="card-hover">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto text-xl font-bold">
                    {person.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">{person.name}</h3>
                    <div className="flex items-center justify-center space-x-1 text-muted-foreground">
                      <Building className="w-4 h-4" />
                      <span className="text-sm">{person.company}</span>
                    </div>
                    <p className="text-sm text-muted-foreground">{person.role}</p>
                    <Badge variant="outline" className="mt-1">Class of {person.year}</Badge>
                  </div>
                  <div className="flex flex-wrap gap-1 justify-center">
                    {person.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">{skill}</Badge>
                    ))}
                  </div>
                  <Button size="sm" className="w-full">
                    <MessageCircle className="w-4 h-4 mr-2" />
                    Connect
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AlumniNetworkPage;