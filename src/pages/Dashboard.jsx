import { Card, Container, Image } from "react-bootstrap";
import { useAuth } from "../context/AuthContext";

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <Container className="mt-5">
      <Card className="shadow p-4">
        <div className="d-flex align-items-center gap-4">
          <Image src={user.image} roundedCircle width={120} />
          <div>
            <h3>
              {user.firstName} {user.lastName}
            </h3>
            <p className="mb-1">@{user.username}</p>
            <p className="mb-1">{user.email}</p>
            <p className="text-muted">{user.gender}</p>
          </div>
        </div>
      </Card>
    </Container>
  );
};

export default Dashboard;
