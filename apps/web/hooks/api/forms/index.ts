import { trpc } from "~/trpc/client";

export const useThemesList = () => {
  return trpc.forms.listThemes.useQuery();
};

export const useCreateForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.create.useMutation({
    onSuccess: () => {
      void utils.forms.list.invalidate();
    },
  });

  return {
    createFormAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
  };
};

export const useFormsList = (options?: {
  status?: "draft" | "published" | "archived";
  includeArchived?: boolean;
}) => {
  return trpc.forms.list.useQuery(options ?? undefined);
};

export const useFormById = (formId: string) => {
  return trpc.forms.getById.useQuery({ formId }, { enabled: Boolean(formId) });
};

export const useUpdateForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.update.useMutation({
    onSuccess: (_data, variables) => {
      void utils.forms.list.invalidate();
      void utils.forms.getById.invalidate({ formId: variables.formId });
    },
  });

  return {
    updateFormAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
  };
};

export const usePublishForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.publish.useMutation({
    onSuccess: (_data, variables) => {
      void utils.forms.list.invalidate();
      void utils.forms.getById.invalidate({ formId: variables.formId });
    },
  });

  return { publishFormAsync: mutation.mutateAsync, isPending: mutation.isPending };
};

export const useUnpublishForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.unpublish.useMutation({
    onSuccess: (_data, variables) => {
      void utils.forms.list.invalidate();
      void utils.forms.getById.invalidate({ formId: variables.formId });
    },
  });

  return { unpublishFormAsync: mutation.mutateAsync, isPending: mutation.isPending };
};

export const useArchiveForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.archive.useMutation({
    onSuccess: () => {
      void utils.forms.list.invalidate();
    },
  });

  return { archiveFormAsync: mutation.mutateAsync, isPending: mutation.isPending };
};

export const useDeleteForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.delete.useMutation({
    onSuccess: () => {
      void utils.forms.list.invalidate();
    },
  });

  return { deleteFormAsync: mutation.mutateAsync, isPending: mutation.isPending };
};

export const useRecordAnalyticsEvent = () => {
  const mutation = trpc.forms.recordAnalyticsEvent.useMutation();
  return {
    recordAnalyticsEventAsync: mutation.mutateAsync,
    isPending: mutation.isPending,
  };
};

export const useAnalyticsSummary = (formId: string) => {
  return trpc.forms.getAnalyticsSummary.useQuery(
    { formId },
    { enabled: Boolean(formId) },
  );
};

export const useDuplicateForm = () => {
  const utils = trpc.useUtils();
  const mutation = trpc.forms.duplicate.useMutation({
    onSuccess: () => {
      void utils.forms.list.invalidate();
    },
  });

  return { duplicateFormAsync: mutation.mutateAsync, isPending: mutation.isPending };
};
