import SignInForm from "@/components/sign-in-form"
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@workspace/ui/components/tabs"

const page = () => {
  return (
    <main>
      <Tabs defaultValue="sign_in" className="w-[400px]">
        <TabsList>
          <TabsTrigger value="sign_in">Sign In</TabsTrigger>
          <TabsTrigger value="join">Request To Join</TabsTrigger>
        </TabsList>
        <TabsContent value="sign_in">
          {/* SignIn Form */}
          <SignInForm />
        </TabsContent>
        <TabsContent value="join">
          {/* TODO SignIn Form */}
          We are currently not accepting new applicants
        </TabsContent>
      </Tabs>
    </main>
  )
}

export default page
