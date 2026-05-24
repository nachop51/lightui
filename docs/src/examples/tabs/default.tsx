import { Tabs, TabsList, TabsTrigger, TabsContent } from 'lightui/tabs'

export default function Example() {
  return (
    <Tabs defaultValue="account" className="w-96">
      <TabsList>
        <TabsTrigger value="account">Account</TabsTrigger>
        <TabsTrigger value="password">Password</TabsTrigger>
        <TabsTrigger value="security">Security</TabsTrigger>
      </TabsList>
      <TabsContent value="account" className="mt-4 text-sm text-muted-foreground">
        Manage your account preferences here.
      </TabsContent>
      <TabsContent value="password" className="mt-4 text-sm text-muted-foreground">
        Change your password.
      </TabsContent>
      <TabsContent value="security" className="mt-4 text-sm text-muted-foreground">
        Review login sessions and 2FA.
      </TabsContent>
    </Tabs>
  )
}
