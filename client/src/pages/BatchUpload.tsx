import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import DashboardLayout from "@/components/DashboardLayout";
import {
  Upload,
  FileText,
  CheckCircle2,
  Clock,
  Download,
  Trash2,
  Play,
  Pause
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const BatchUpload = () => {
  const navigate = useNavigate();
  const [files, setFiles] = useState<any[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const uploadedFiles = Array.from(e.target.files || []);
    const newFiles = uploadedFiles.map((file, idx) => ({
      id: Date.now() + idx,
      name: file.name,
      size: (file.size / 1024).toFixed(2) + " KB",
      status: "pending",
      progress: 0
    }));
    setFiles([...files, ...newFiles]);
    toast.success(`${uploadedFiles.length} file(s) added`);
  };

  const handleProcess = () => {
    setIsProcessing(true);
    let currentProgress = 0;
    
    const interval = setInterval(() => {
      currentProgress += 10;
      setProgress(currentProgress);
      
      if (currentProgress >= 100) {
        clearInterval(interval);
        setIsProcessing(false);
        setFiles(files.map(f => ({ ...f, status: "completed", progress: 100 })));
        toast.success("Batch processing completed!");
      }
    }, 500);
  };

  const handleRemoveFile = (id: number) => {
    setFiles(files.filter(f => f.id !== id));
    toast.success("File removed");
  };

  const processedResults = [
    {
      id: 1,
      filename: "claims_batch_1.csv",
      total: 150,
      verified: 150,
      true: 45,
      false: 89,
      misleading: 16,
      date: "Nov 27, 2025"
    },
    {
      id: 2,
      filename: "social_media_posts.txt",
      total: 87,
      verified: 87,
      true: 23,
      false: 58,
      misleading: 6,
      date: "Nov 26, 2025"
    }
  ];

  return (
    <DashboardLayout>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Batch Upload & Processing
          </h1>
          <p className="text-muted-foreground text-lg">
            Upload and verify multiple claims at once
          </p>
        </div>

        {/* Upload Area */}
        <Card className="p-8 mb-8">
          <div className="border-2 border-dashed border-border rounded-xl p-12 text-center hover:border-purple-300 dark:hover:border-purple-700 transition-all cursor-pointer group">
            <input
              type="file"
              id="batch-upload"
              className="hidden"
              multiple
              accept=".csv,.txt,.json"
              onChange={handleFileUpload}
            />
            <label htmlFor="batch-upload" className="cursor-pointer">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                <Upload className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-xl font-bold mb-2">Upload Files</h3>
              <p className="text-muted-foreground mb-4">
                Drag and drop files here or click to browse
              </p>
              <p className="text-sm text-muted-foreground">
                Supported formats: CSV, TXT, JSON (Max 10MB per file)
              </p>
            </label>
          </div>
        </Card>

        {/* File List */}
        {files.length > 0 && (
          <Card className="p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold">Uploaded Files ({files.length})</h2>
              <div className="flex gap-2">
                <Button
                  onClick={handleProcess}
                  disabled={isProcessing}
                  className="bg-gradient-to-r from-purple-600 to-blue-600"
                >
                  {isProcessing ? (
                    <>
                      <Pause className="w-4 h-4 mr-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Process All
                    </>
                  )}
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setFiles([])}
                  disabled={isProcessing}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear All
                </Button>
              </div>
            </div>

            {isProcessing && (
              <div className="mb-6 p-4 bg-purple-50 dark:bg-purple-950/20 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-semibold">Processing...</span>
                  <span className="font-bold">{progress}%</span>
                </div>
                <Progress value={progress} className="h-2" />
              </div>
            )}

            <div className="space-y-3">
              {files.map((file) => (
                <div
                  key={file.id}
                  className="flex items-center justify-between p-4 rounded-xl border border-border"
                >
                  <div className="flex items-center gap-4 flex-1">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{file.name}</p>
                      <p className="text-sm text-muted-foreground">{file.size}</p>
                    </div>
                    <Badge
                      variant={
                        file.status === "completed" ? "default" :
                        file.status === "processing" ? "secondary" :
                        "outline"
                      }
                      className={
                        file.status === "completed" ? "bg-green-500" : ""
                      }
                    >
                      {file.status === "completed" && <CheckCircle2 className="w-3 h-3 mr-1" />}
                      {file.status === "processing" && <Clock className="w-3 h-3 mr-1" />}
                      {file.status}
                    </Badge>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleRemoveFile(file.id)}
                    disabled={isProcessing}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Processing History */}
        <Card className="p-6">
          <h2 className="text-2xl font-bold mb-6">Processing History</h2>
          <div className="space-y-4">
            {processedResults.map((result) => (
              <div
                key={result.id}
                className="p-6 rounded-xl border border-border hover:border-purple-300 dark:hover:border-purple-700 transition-all"
              >
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="font-bold text-lg mb-1">{result.filename}</h3>
                    <p className="text-sm text-muted-foreground">{result.date}</p>
                  </div>
                  <Button size="sm" variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download Results
                  </Button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div className="text-center p-3 bg-slate-50 dark:bg-slate-800 rounded-lg">
                    <p className="text-2xl font-black">{result.total}</p>
                    <p className="text-xs text-muted-foreground">Total Claims</p>
                  </div>
                  <div className="text-center p-3 bg-blue-50 dark:bg-blue-950/20 rounded-lg">
                    <p className="text-2xl font-black text-blue-600">{result.verified}</p>
                    <p className="text-xs text-muted-foreground">Verified</p>
                  </div>
                  <div className="text-center p-3 bg-green-50 dark:bg-green-950/20 rounded-lg">
                    <p className="text-2xl font-black text-green-600">{result.true}</p>
                    <p className="text-xs text-muted-foreground">True</p>
                  </div>
                  <div className="text-center p-3 bg-red-50 dark:bg-red-950/20 rounded-lg">
                    <p className="text-2xl font-black text-red-600">{result.false}</p>
                    <p className="text-xs text-muted-foreground">False</p>
                  </div>
                  <div className="text-center p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg">
                    <p className="text-2xl font-black text-yellow-600">{result.misleading}</p>
                    <p className="text-xs text-muted-foreground">Misleading</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Instructions */}
        <Card className="p-6 mt-6 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-blue-950/20 dark:to-purple-950/20 border-blue-200 dark:border-blue-800">
          <h3 className="font-bold text-lg mb-4">File Format Guidelines</h3>
          <div className="space-y-2 text-sm">
            <p><strong>CSV:</strong> Each row should contain a claim. First column will be used as the claim text.</p>
            <p><strong>TXT:</strong> Each line should contain one claim.</p>
            <p><strong>JSON:</strong> Array of objects with "claim" or "text" property.</p>
          </div>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default BatchUpload;
