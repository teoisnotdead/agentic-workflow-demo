import {
    Card,
    CardContent,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"

const MOCK_CONSULTANTS = [
    {
        id: "1",
        name: "Alice Johnson",
        role: "Senior Frontend Developer",
        stack: ["React", "TypeScript", "Tailwind", "Bootstrap"],
        allocation: 80,
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "2",
        name: "Bob Smith",
        role: "Cloud Architect",
        stack: ["AWS", "Terraform", "Docker"],
        allocation: 40,
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "3",
        name: "Charlie Brown",
        role: "Backend Engineer",
        stack: ["Node.js", "Express", "PostgreSQL", "JavaScript", "TypeScript"],
        allocation: 100,
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "4",
        name: "Diana Prince",
        role: "Product Designer",
        stack: ["Figma", "UI/UX", "CSS"],
        allocation: 60,
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "5",
        name: "Evan Wright",
        role: "DevOps Engineer",
        stack: ["Kubernetes", "CI/CD", "Ansible"],
        allocation: 20,
        avatarUrl: "https://github.com/shadcn.png",
    },
    {
        id: "6",
        name: "Fiona Gallagher",
        role: "Fullstack Developer",
        stack: ["Next.js", "GraphQL", "Prisma", "TypeScript"],
        allocation: 90,
        avatarUrl: "https://github.com/shadcn.png",
    },
]

export default function Page() {
    return (
        <div className="container mx-auto py-10">
            <h1 className="text-3xl font-bold mb-8 text-center">
                Staffing Dashboard
            </h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {MOCK_CONSULTANTS.map((consultant) => (
                    <Card key={consultant.id} className="flex flex-col h-full">
                        <CardHeader className="flex-row items-center gap-4 space-y-0 pb-2">
                            <Avatar>
                                <AvatarImage
                                    src={consultant.avatarUrl}
                                    alt={consultant.name}
                                />
                                <AvatarFallback>{consultant.name[0]}</AvatarFallback>
                            </Avatar>
                            <CardTitle className="text-lg">{consultant.name}</CardTitle>
                        </CardHeader>
                        <CardContent className="flex-1 space-y-4">
                            <p className="text-sm text-muted-foreground font-medium">
                                {consultant.role}
                            </p>
                            <div className="flex flex-wrap gap-2">
                                {consultant.stack.map((tech) => (
                                    <Badge key={tech} variant="secondary">
                                        {tech}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                        <CardFooter className="flex flex-col gap-2 pt-4 border-t">
                            <div className="flex w-full justify-between text-sm text-muted-foreground">
                                <span>Allocation</span>
                                <span>{consultant.allocation}%</span>
                            </div>
                            <Progress value={consultant.allocation} className="h-2" />
                        </CardFooter>
                    </Card>
                ))}
            </div>
        </div>
    )
}
