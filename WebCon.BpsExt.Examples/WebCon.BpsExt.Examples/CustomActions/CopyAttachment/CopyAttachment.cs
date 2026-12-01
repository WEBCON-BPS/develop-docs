using System;
using System.Text;
using System.Threading.Tasks;
using WebCon.WorkFlow.SDK.ActionPlugins;
using WebCon.WorkFlow.SDK.ActionPlugins.Model;
using WebCon.WorkFlow.SDK.Common.Model;
using WebCon.WorkFlow.SDK.Documents;
using WebCon.WorkFlow.SDK.Documents.Model.Attachments;
using WebCon.WorkFlow.SDK.Tools.Data;

namespace WebCon.BpsExt.Examples.CustomActions.CopyAttachment;

public class CopyAttachment : CustomAction<CopyAttachmentConfig>
{
    private readonly StringBuilder _logger = new();

    public override async Task RunAsync(RunCustomActionParams args)
    {
        try
        {
            var attachmentId = await GetExistingAttachmentId(args.Context);
            var targetDocumentId = await GetTargetDocumentId(args.Context);
            await AddAttachmentToDocument(attachmentId, targetDocumentId, args.Context);
        }
        catch (Exception ex)
        {
            args.HasErrors = true;
            args.Message = ex.Message;
            _logger.AppendLine(ex.ToString());
        }
        finally
        {
            args.LogMessage = _logger.ToString();
            args.Context.PluginLogger.AppendDebug(_logger.ToString());
        }
    }

    private async Task<int> GetExistingAttachmentId(BaseContext context)
    {
        _logger.AppendLine("Getting attachment id");
        var result = await ExecuteQueryAsync(Configuration.AttachmentIdQuery, context);

        if (int.TryParse(result, out var id))
            return id;

        throw new Exception($"Value returned from query is not valid. Value: {result}");
    }

    private async Task<long> GetTargetDocumentId(BaseContext context)
    {
        _logger.AppendLine("Getting target document id");
        var result = await ExecuteQueryAsync(Configuration.DocumentIdQuery, context);

        if (long.TryParse(result, out var id))
            return id;

        throw new Exception($"Value returned from query is not valid. Value: {result}");
    }

    private async Task<string> ExecuteQueryAsync(string query, BaseContext context)
    {
        var sqlHelper = new SqlExecutionHelper(context);
        _logger.AppendLine($"Executing query {query}");
        var result = await sqlHelper.ExecSqlCommandScalarAsync(query);
        return result?.ToString();
    }

    private static async Task AddAttachmentToDocument(int attachmentId, long targetDocumentId, BaseContext context)
    {
        var attachmentManager = new DocumentAttachmentsManager(context);
        var existingAttachment = await attachmentManager.GetAttachmentAsync(attachmentId);
        var addAttachmentParams = new AddAttachmentParams()
        {
            Attachment = existingAttachment,
            DocumentId = targetDocumentId,
        };
        await attachmentManager.AddAttachmentAsync(addAttachmentParams);
    }
}