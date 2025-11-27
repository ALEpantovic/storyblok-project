import AssetUploader from '@/components/AssetUpload';
import CreateComponent from '@/components/CreateComponent';
import CreateStory from '@/components/CreateStory';

export default function RootLayout({ children }) {
  return (
      <html lang="en">
        <body>
          {children}
          <div style={{maxWidth:980,margin:'24px auto',padding:'0 12px'}}>
            <CreateComponent />
            <CreateStory />
            <AssetUploader />
          </div>
        </body>
      </html>
  );
}