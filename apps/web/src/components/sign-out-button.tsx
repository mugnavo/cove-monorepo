import { authClient } from "@repo/auth/auth-client";
import { authQueryOptions } from "@repo/auth/tanstack/queries";
import { Button } from "@repo/ui/components/button";
import { toast } from "@repo/ui/components/toast";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "@tanstack/react-router";

export function SignOutButton() {
  const queryClient = useQueryClient();
  const router = useRouter();
  const signOut = useMutation({
    mutationFn: async () => {
      const { error } = await authClient.signOut();
      if (error) throw new Error(error.message);
    },
    onSuccess: async () => {
      queryClient.setQueryData(authQueryOptions().queryKey, null);
      await router.invalidate();
    },
    onError: () => {
      toast.add({ type: "error", description: "Could not sign out. Please try again." });
    },
  });

  return (
    <Button
      onClick={() => signOut.mutate()}
      disabled={signOut.isPending}
      type="button"
      className="w-fit"
      variant="destructive"
      size="lg"
    >
      Sign out
    </Button>
  );
}
